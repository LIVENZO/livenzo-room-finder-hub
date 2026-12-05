import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Room } from '@/types/room';
import { useAuth } from '@/context/auth';
import { getRoomPricing } from '@/utils/pricingUtils';
import BookingFlowSheet from './BookingFlowSheet';
import { useBookVisit } from './BookVisitDialog';
import { trackBehaviour } from '@/services/BehaviourTrackingService';

interface StickyBottomBarProps {
  room: Room;
  actionCardRef: React.RefObject<HTMLDivElement>;
}

const StickyBottomBar = ({ room, actionCardRef }: StickyBottomBarProps) => {
  const { isOwner, user } = useAuth();
  const [isVisible, setIsVisible] = useState(true);
  const [bookingSheetOpen, setBookingSheetOpen] = useState(false);
  const { openVisitDialog, visitDialog } = useBookVisit(room);
  const pricing = getRoomPricing(room);


  useEffect(() => {
    const handleScroll = () => {
      if (!actionCardRef.current) {
        setIsVisible(true);
        return;
      }

      const actionCardRect = actionCardRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const isActionCardVisible = actionCardRect.top < viewportHeight && actionCardRect.bottom > 100;
      setIsVisible(!isActionCardVisible);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [actionCardRef]);

  if (isOwner) {
    return null;
  }

  const handleBookVisit = () => {
    trackBehaviour('book_visit_tapped', { roomId: room.id });
    openVisitDialog();
  };


  const handleBookNow = () => {
    trackBehaviour('book_room_tapped', { roomId: room.id });
    if (!user) {
      toast.error('Please login to book a room');
      return;
    }
    setBookingSheetOpen(true);
  };

  return (
    <>
      <div
        className={`fixed bottom-[calc(4rem+env(safe-area-inset-bottom))] left-0 right-0 z-50 transition-transform duration-300 ease-in-out md:bottom-0 ${
          isVisible ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="bg-background/95 backdrop-blur-lg border-t border-border/50 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
          <div className="container max-w-6xl mx-auto px-4 py-3">
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={handleBookVisit}
                className="flex-1 h-12 rounded-full text-sm font-semibold border-primary/30 text-primary hover:bg-primary/5 hover:border-primary/50 active:scale-[0.97] transition-all duration-150"
              >
                Book a Visit
              </Button>
              <Button
                onClick={handleBookNow}
                className="flex-1 h-12 rounded-full text-sm font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25 active:scale-[0.97] transition-all duration-150"
              >
                Book Now 🏠
              </Button>
            </div>
          </div>
        </div>
        <div className="bg-background/95 h-safe-area-inset-bottom" />
      </div>

      {user && (
        <BookingFlowSheet
          open={bookingSheetOpen}
          onOpenChange={setBookingSheetOpen}
          roomId={room.id}
          userId={user.id}
          roomTitle={room.title}
          roomPrice={room.price}
          room={room}
          userName={user.user_metadata?.full_name || user.user_metadata?.name || ''}
          userPhone={user.phone || user.user_metadata?.phone || ''}
          userEmail={user.email || ''}
        />
      )}

      {visitDialog}

    </>
  );
};

export default StickyBottomBar;
