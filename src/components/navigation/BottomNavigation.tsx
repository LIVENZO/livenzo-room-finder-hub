import React, { useEffect, useRef, useState } from 'react';
import { Home, Loader2, MapPin, Plus, Search, Share2, User, Users } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { useRooms } from '@/context/RoomContext';
import { useAuth } from '@/context/auth';
import { useReferral } from '@/hooks/useReferral';
import { useListRoomFlow } from '@/hooks/useListRoomFlow';

type NavigationAction = 'search' | 'near-me';

interface NavigationState {
  bottomNavAction?: NavigationAction;
  requestId?: number;
}

const BottomNavigation: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { nearMeActive } = useRooms();
  const { isOwner } = useAuth();
  const { shareOnWhatsApp, isLoading } = useReferral();
  const { openListRoom } = useListRoomFlow();
  const [referralOpen, setReferralOpen] = useState(false);
  const state = location.state as NavigationState | null;

  const openListings = (action?: NavigationAction) => {
    navigate('/find-room', {
      state: action ? { bottomNavAction: action, requestId: Date.now() } : null,
    });
  };

  const handleReferralShare = async () => {
    const shared = await shareOnWhatsApp();
    if (shared) setReferralOpen(false);
  };

  const searchAction = location.pathname === '/find-room' ? state?.bottomNavAction : undefined;
  const listingsActive = location.pathname === '/find-room' || location.pathname.startsWith('/room/');
  const listRoomActive =
    ['/list-room', '/add-property', '/set-location'].includes(location.pathname) ||
    location.pathname.startsWith('/edit-room/');

  const shareItem = {
    label: 'Share',
    icon: Share2,
    active: referralOpen,
    onClick: () => setReferralOpen(true),
  };

  const items = [
    {
      label: 'Home',
      icon: Home,
      active: isOwner ? location.pathname === '/dashboard' : listingsActive && !searchAction && !nearMeActive,
      onClick: () => (isOwner ? navigate('/dashboard') : openListings()),
    },
    {
      label: 'Search',
      icon: Search,
      active: searchAction === 'search',
      onClick: () => openListings('search'),
    },
    isOwner
      ? {
          label: 'List Room',
          icon: Plus,
          active: listRoomActive,
          onClick: () => {
            void openListRoom();
          },
        }
      : shareItem,
    isOwner
      ? shareItem
      : {
          label: 'Near Me',
          icon: MapPin,
          active: searchAction === 'near-me' || (location.pathname === '/find-room' && nearMeActive),
          onClick: () => openListings('near-me'),
        },
    {
      label: 'Profile',
      icon: User,
      active: location.pathname === '/profile',
      onClick: () => navigate('/profile'),
    },
  ];

  const itemsRef = useRef(items);
  itemsRef.current = items;

  // Instagram-style horizontal swipe between tabs. Ignores vertical scrolls,
  // form fields, dialogs, maps, carousels and any horizontally scrollable area.
  useEffect(() => {
    let start: { x: number; y: number; t: number } | null = null;

    const isBlocked = (target: EventTarget | null) => {
      let el = target instanceof Element ? target : null;
      while (el && el !== document.body) {
        if (
          el.matches(
            'input, textarea, select, [contenteditable="true"], [role="dialog"], [role="slider"], [data-no-swipe], [aria-roledescription="carousel"], .leaflet-container, [data-vaul-drawer], video'
          )
        ) return true;
        const style = window.getComputedStyle(el);
        if (/(auto|scroll)/.test(style.overflowX) && el.scrollWidth > el.clientWidth + 1) return true;
        el = el.parentElement;
      }
      return false;
    };

    const onStart = (e: TouchEvent) => {
      if (e.touches.length !== 1 || isBlocked(e.target)) { start = null; return; }
      const t = e.touches[0];
      start = { x: t.clientX, y: t.clientY, t: Date.now() };
    };

    const onEnd = (e: TouchEvent) => {
      if (!start) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - start.x;
      const dy = t.clientY - start.y;
      const elapsed = Date.now() - start.t;
      start = null;
      if (Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * 0.5 || elapsed > 700) return;
      if (document.querySelector('[role="dialog"]')) return;
      const list = itemsRef.current;
      const current = list.findIndex((item) => item.active);
      if (current === -1) return;
      const next = current + (dx < 0 ? 1 : -1);
      if (next < 0 || next >= list.length) return;
      list[next].onClick();
    };

    document.addEventListener('touchstart', onStart, { passive: true });
    document.addEventListener('touchend', onEnd, { passive: true });
    return () => {
      document.removeEventListener('touchstart', onStart);
      document.removeEventListener('touchend', onEnd);
    };
  }, []);

  return (
    <>
      <nav
        data-mobile-bottom-navigation
        aria-label="Primary mobile navigation"
        className="fixed inset-x-0 bottom-0 z-[60] border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_18px_hsl(var(--foreground)/0.08)] backdrop-blur-lg md:hidden"
      >
        <div className="grid h-16 grid-cols-5">
          {items.map(({ label, icon: Icon, active, onClick }) => (
            <Button
              key={label}
              type="button"
              variant="ghost"
              aria-label={label}
              aria-current={active ? 'page' : undefined}
              onClick={onClick}
              className={cn(
                'h-16 min-w-0 flex-col gap-1 rounded-none px-1 py-1.5 text-[11px] font-medium text-muted-foreground transition-colors',
                'hover:bg-primary/5 hover:text-primary',
                active && 'bg-primary/5 text-primary'
              )}
            >
              <span className={cn('flex h-7 w-10 items-center justify-center rounded-full transition-colors', active && 'bg-primary/10')}>
                <Icon className="h-[21px] w-[21px]" strokeWidth={active ? 2.4 : 2} />
              </span>
              <span className="w-full truncate">{label}</span>
            </Button>
          ))}
        </div>
      </nav>

      <Dialog open={referralOpen} onOpenChange={setReferralOpen}>
        <DialogContent className="w-[calc(100%-2rem)] max-w-sm rounded-lg border-primary/15 p-6 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Users className="h-6 w-6" aria-hidden="true" />
          </div>
          <DialogHeader className="text-center sm:text-center">
            <DialogTitle className="text-xl">Refer a Friend</DialogTitle>
            <DialogDescription className="pt-1 text-sm leading-relaxed">
              Earn ₹500 when your friend completes their first booking.
            </DialogDescription>
          </DialogHeader>
          <Button
            type="button"
            onClick={handleReferralShare}
            disabled={isLoading}
            className="mt-1 h-11 w-full rounded-full font-semibold"
          >
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Share2 className="mr-2 h-4 w-4" aria-hidden="true" />
            )}
            {isLoading ? 'Preparing link...' : 'Share Now'}
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default BottomNavigation;