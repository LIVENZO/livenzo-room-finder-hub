import React, { createContext, useContext, useState, useEffect, useMemo, useRef, useCallback } from "react";
import { toast } from "sonner";
import { Room, RoomFilters, PropertyTypeFilter, SearchFeedback } from "@/types/room";
import { fetchRooms as fetchRoomsService } from "@/services/roomService";
import { searchRooms as searchRoomsService } from "@/services/roomFetchService";
import { useRoomFilters } from "@/hooks/useRoomFilters";
import { useNearMe } from "@/hooks/useNearMe";
import { useHotspotSearch } from "@/hooks/useHotspotSearch";
import { Hotspot } from "@/services/HotspotService";

interface RoomContextType {
  rooms: Room[];
  isLoading: boolean;
  filters: RoomFilters;
  filteredRooms: Room[];
  setFilters: (filters: RoomFilters) => void;
  getRoom: (id: string) => Room | undefined;
  refreshRooms: () => Promise<void>;
  clearAllFilters: () => void;
  searchText: string;
  setSearchText: (text: string) => void;
  // Near Me state
  nearMeActive: boolean;
  nearMeLoading: boolean;
  nearMeError: string | null;
  activateNearMe: () => void;
  deactivateNearMe: () => void;
  // Hotspot state
  hotspotSuggestions: Hotspot[];
  activeHotspot: Hotspot | null;
  updateHotspotSuggestions: (query: string) => void;
  selectHotspot: (hotspot: Hotspot) => void;
  clearHotspot: () => void;
  allHotspots: Hotspot[];
  searchFeedback: SearchFeedback;
}

const RoomContext = createContext<RoomContextType | undefined>(undefined);

export const RoomProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [searchScopeRooms, setSearchScopeRooms] = useState<Room[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const fetchRequestRef = useRef(0);
  const searchRequestRef = useRef(0);
  const [searchFeedback, setSearchFeedback] = useState<SearchFeedback>({ mode: 'strict' });

  const {
    isActive: nearMeActive,
    isLoading: nearMeLoading,
    error: nearMeError,
    activateNearMe: activateNearMeRaw,
    deactivateNearMe,
    calculateRoomDistances,
  } = useNearMe();

  const {
    hotspots,
    suggestions: hotspotSuggestions,
    activeHotspot,
    updateSuggestions: updateHotspotSuggestions,
    selectHotspot: selectHotspotRaw,
    clearHotspot,
  } = useHotspotSearch();

  // Near Me and hotspot search are mutually exclusive: the filter the user
  // picks last wins, so both are never applied to the same result set.
  const activateNearMe = useCallback(() => {
    clearHotspot();
    activateNearMeRaw();
  }, [activateNearMeRaw, clearHotspot]);

  const selectHotspot = useCallback((hotspot: Hotspot) => {
    deactivateNearMe();
    selectHotspotRaw(hotspot);
  }, [deactivateNearMe, selectHotspotRaw]);

  const { filters, setFilters, filteredRooms, clearAllFilters, searchText, setSearchText } = useRoomFilters(
    useMemo(() => {
      if (nearMeActive) {
        return calculateRoomDistances(searchScopeRooms);
      }
      return searchScopeRooms.map((room) => ({ ...room, distance: undefined }));
    }, [searchScopeRooms, nearMeActive, calculateRoomDistances]),
    activeHotspot,
    hotspots,
    nearMeActive,
  );

  const syncRooms = async (propertyType: PropertyTypeFilter = filters.propertyType ?? 'all', showSuccessToast = false) => {
    const requestId = ++fetchRequestRef.current;
    setIsLoading(true);

    try {
      const [allRooms, scopedRooms] = await Promise.all([
        fetchRoomsService('all'),
        propertyType === 'all' ? Promise.resolve<Room[] | null>(null) : fetchRoomsService(propertyType),
      ]);

      if (requestId !== fetchRequestRef.current) return;

      setRooms(allRooms);
      setSearchScopeRooms(scopedRooms ?? allRooms);

      if (showSuccessToast) {
        toast.success("Rooms refreshed successfully");
      }
    } catch {
      if (requestId === fetchRequestRef.current) {
        toast.error(showSuccessToast ? "Failed to refresh rooms" : "Failed to load rooms");
      }
    } finally {
      if (requestId === fetchRequestRef.current) {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    const query = searchText.trim();
    if (!query) {
      searchRequestRef.current += 1;
      setSearchFeedback({ mode: 'strict' });
      void syncRooms(filters.propertyType ?? 'all');
      return;
    }

    const requestId = ++searchRequestRef.current;
    setIsLoading(true);
    const timer = window.setTimeout(async () => {
      try {
        const result = await searchRoomsService(query, filters, hotspots);
        if (requestId !== searchRequestRef.current) return;
        setSearchScopeRooms(result.rooms);
        setSearchFeedback(result.feedback);
      } catch {
        if (requestId === searchRequestRef.current) {
          setSearchScopeRooms([]);
          setSearchFeedback({
            mode: 'none',
            message: 'Search is temporarily unavailable. Please try again.',
          });
        }
      } finally {
        if (requestId === searchRequestRef.current) setIsLoading(false);
      }
    }, 300);

    return () => window.clearTimeout(timer);
  }, [searchText, filters, hotspots]);

  const refreshRooms = async () => {
    await syncRooms(filters.propertyType ?? 'all', true);
  };

  const getRoom = (id: string) => {
    return rooms.find((room) => room.id === id);
  };

  return (
    <RoomContext.Provider
      value={{
        rooms,
        isLoading,
        filters,
        filteredRooms,
        setFilters,
        getRoom,
        refreshRooms,
        clearAllFilters,
        searchText,
        setSearchText,
        nearMeActive,
        nearMeLoading,
        nearMeError,
        activateNearMe,
        deactivateNearMe,
        hotspotSuggestions,
        activeHotspot,
        updateHotspotSuggestions,
        selectHotspot,
        clearHotspot,
        allHotspots: hotspots,
        searchFeedback,
      }}
    >
      {children}
    </RoomContext.Provider>
  );
};

export const useRooms = () => {
  const context = useContext(RoomContext);
  if (context === undefined) {
    throw new Error("useRooms must be used within a RoomProvider");
  }
  return context;
};

export type { Room } from "@/types/room";
