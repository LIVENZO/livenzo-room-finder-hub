import React, { useEffect, useRef, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { Browser } from "@capacitor/browser";
import { Capacitor } from "@capacitor/core";
import { useAuth } from "@/context/auth";
import { useRooms } from "@/context/RoomContext";
import { supabase } from "@/integrations/supabase/client";

// Same support number already used by the Book a Visit flow (BookVisitDialog).
const SUPPORT_PHONE = "917488698970";
const BASE_MESSAGE = "Hi, I need help to find PG/Hostel/BHK.";

const openExternalUrl = async (url: string) => {
  if (Capacitor.isNativePlatform()) {
    try {
      await Browser.open({ url });
      return;
    } catch (error) {
      console.error("Failed to open external URL in browser:", error);
    }
  }
  window.open(url, "_blank", "noopener,noreferrer");
};

/**
 * Floating WhatsApp support button for renter screens: the Student dashboard,
 * the Find Room listings page and property pages. Never rendered for owners.
 */
const FloatingWhatsAppButton: React.FC = () => {
  const location = useLocation();
  const { isOwner, user, userRole } = useAuth();
  const { getRoom } = useRooms();
  // The context hands out a new function identity on every render, so read it
  // through a ref to keep this effect from restarting and cancelling its own fetch.
  const getRoomRef = useRef(getRoom);
  getRoomRef.current = getRoom;
  const { id } = useParams<{ id: string }>();

  const isDashboard = location.pathname === "/dashboard";
  const isFindRoom = location.pathname === "/find-room";
  const isRoomPage = /^\/room\/[^/]+$/.test(location.pathname);
  const visible =
    Boolean(user) &&
    !isOwner &&
    // Wait until the signed-in role is known so owners never see a flash.
    userRole !== null &&
    (isDashboard || isFindRoom || isRoomPage);

  const [propertyName, setPropertyName] = useState<string | null>(null);

  useEffect(() => {
    if (!visible || !isRoomPage || !id) {
      setPropertyName(null);
      return;
    }

    const cached = getRoomRef.current(id);
    const cachedName = cached?.house_name || cached?.title || null;
    if (cachedName) {
      setPropertyName(cachedName);
      return;
    }

    let active = true;
    supabase
      .from("rooms")
      .select("title, house_name")
      .eq("id", id)
      .maybeSingle()
      .then(({ data }) => {
        if (!active) return;
        setPropertyName(data?.house_name || data?.title || null);
      });

    return () => {
      active = false;
    };
  }, [visible, isRoomPage, id]);

  if (!visible) return null;

  const message = propertyName
    ? `${BASE_MESSAGE}\n\n🏢 ${propertyName}`
    : BASE_MESSAGE;

  const handleClick = () => {
    openExternalUrl(`https://wa.me/${SUPPORT_PHONE}?text=${encodeURIComponent(message)}`);
  };

  return (
    <button
      type="button"
      aria-label="Chat with Livenzo on WhatsApp"
      onClick={handleClick}
      className="fixed right-4 z-[55] grid h-14 w-14 place-items-center rounded-full bg-[#25D366] shadow-[0_8px_24px_rgba(37,211,102,0.38)] transition-transform duration-200 active:scale-95 md:right-6 md:bottom-6"
      style={{ bottom: "calc(5.5rem + env(safe-area-inset-bottom))" }}
    >
      <span aria-hidden="true" className="whatsapp-ripple" />
      <span aria-hidden="true" className="whatsapp-ripple whatsapp-ripple--delayed" />
      <svg
        viewBox="0 0 48 48"
        className="relative h-7 w-7"
        fill="#ffffff"
        aria-hidden="true"
      >
        <path d="M24.004 4C12.952 4 4 12.952 4 24c0 3.52.926 6.966 2.686 10.002L4 44l10.22-2.61A19.9 19.9 0 0 0 24.004 44C35.048 44 44 35.048 44 24S35.048 4 24.004 4zm0 36.002c-3.1 0-6.14-.834-8.792-2.41l-.63-.376-6.06 1.548 1.62-5.91-.41-.66A15.89 15.89 0 0 1 8.002 24c0-8.82 7.18-16.002 16.002-16.002S40.004 15.18 40.004 24 32.824 40.002 24.004 40.002zm8.79-11.99c-.48-.24-2.84-1.4-3.28-1.56-.44-.16-.76-.24-1.08.24-.32.48-1.24 1.56-1.52 1.88-.28.32-.56.36-1.04.12-.48-.24-2.02-.744-3.85-2.37-1.42-1.27-2.38-2.83-2.66-3.31-.28-.48-.03-.74.21-.98.22-.22.48-.56.72-.84.24-.28.32-.48.48-.8.16-.32.08-.6-.04-.84-.12-.24-1.08-2.6-1.48-3.56-.39-.94-.79-.81-1.08-.82l-.92-.02c-.32 0-.84.12-1.28.6-.44.48-1.68 1.64-1.68 4s1.72 4.64 1.96 4.96c.24.32 3.39 5.17 8.21 7.25 1.15.5 2.04.8 2.74 1.02 1.15.37 2.2.32 3.03.2.92-.14 2.84-1.16 3.24-2.28.4-1.12.4-2.08.28-2.28-.12-.2-.44-.32-.92-.56z" />
      </svg>
    </button>
  );
};

export default FloatingWhatsAppButton;
