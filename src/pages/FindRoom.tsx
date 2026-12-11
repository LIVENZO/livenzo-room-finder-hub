
import React, { useEffect, useRef, useState } from 'react';
import { useRooms } from '@/context/RoomContext';
import { RoomFilters, PropertyTypeFilter as PropertyTypeFilterValue } from '@/types/room';
import Layout from '@/components/Layout';
import SearchBar from '@/components/room/SearchBar';
import FullScreenSearch from '@/components/room/FullScreenSearch';
import FilterSidebar from '@/components/room/FilterSidebar';
import MobileFilterSheet from '@/components/room/MobileFilterSheet';
import RoomResults from '@/components/room/RoomResults';
import PromoBannerSlider from '@/components/room/PromoBannerSlider';
import PropertyTypeFilter from '@/components/room/PropertyTypeFilter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { SlidersHorizontal, RotateCcw, MessageCircle } from 'lucide-react';
import { useScrollDirection } from '@/hooks/useScrollDirection';
import { cn } from '@/lib/utils';
import { useLocation, useNavigate } from 'react-router-dom';
import { logSearch } from '@/services/SearchAnalyticsService';
import Seo, { OG_ROOMS } from '@/components/seo/Seo';
import { buildRoomJsonLd } from '@/utils/roomSchema';

const FindRoom: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const searchOpeningRef = useRef(false);
  const searchOpen = Boolean((location.state as { fullScreenSearch?: boolean } | null)?.fullScreenSearch);
  const openSearch = () => {
    if (searchOpen || searchOpeningRef.current) return;
    searchOpeningRef.current = true;
    // Consume bottom-navigation commands on the underlying history entry so Back cannot replay them.
    const baseState = { ...location.state, bottomNavAction: undefined };
    if (location.state?.bottomNavAction) {
      navigate(`${location.pathname}${location.search}`, { replace: true, state: baseState, preventScrollReset: true });
    }
    navigate(`${location.pathname}${location.search}`, {
      state: { ...baseState, fullScreenSearch: true },
      preventScrollReset: true,
    });
  };
  const closeSearch = () => {
    searchOpeningRef.current = false;
    navigate(-1);
  };
  useEffect(() => { searchOpeningRef.current = false; }, [location.key]);
  const {
    filteredRooms,
    filters,
    setFilters,
    isLoading,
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
    allHotspots,
    searchFeedback,
  } = useRooms();
  const [tempFilters, setTempFilters] = useState<RoomFilters>(filters);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [propertyTypeFilter, setPropertyTypeFilter] = useState<PropertyTypeFilterValue>('all');

  useEffect(() => {
    const state = location.state as { bottomNavAction?: 'search' | 'near-me'; requestId?: number } | null;
    if (state?.bottomNavAction === 'search') {
      openSearch();
    } else if (state?.bottomNavAction === 'near-me' && !nearMeActive && !nearMeLoading) {
      handleNearMeActivate();
    }
  }, [location.state]);

  const handlePropertyTypeChange = (value: PropertyTypeFilterValue) => {
    setPropertyTypeFilter(value);
    setFilters({ ...filters, propertyType: value });
    logSearch({
      searchQuery: searchText,
      selectedCategory: value,
      nearMeUsed: nearMeActive,
      hotspotUsed: activeHotspot?.name,
      filters: { ...filters, propertyType: value },
    });
  };

  useEffect(() => {
    setTempFilters(filters);
  }, [filters]);

  const handleSearchChange = (text: string) => {
    setSearchText(text);
    logSearch({
      searchQuery: text,
      selectedCategory: propertyTypeFilter,
      nearMeUsed: nearMeActive,
      hotspotUsed: activeHotspot?.name,
      filters,
    });
  };

  const handleNearMeActivate = () => {
    activateNearMe();
    logSearch({
      searchQuery: searchText,
      selectedCategory: propertyTypeFilter,
      nearMeUsed: true,
      // Tapping Near Me cancels any active hotspot, so none is applied here.
      hotspotUsed: undefined,
      filters,
    });
  };

  const handleHotspotSelect = (hotspot: any) => {
    selectHotspot(hotspot);
    logSearch({
      searchQuery: '',
      selectedCategory: propertyTypeFilter,
      nearMeUsed: false,
      hotspotUsed: hotspot.name,
      filters,
    });
  };

  const applyFilters = () => {
    setFilters(tempFilters);
    setPropertyTypeFilter(tempFilters.propertyType || 'all');
    setShowMobileFilters(false);
    logSearch({
      searchQuery: searchText,
      selectedCategory: tempFilters.propertyType || 'all',
      nearMeUsed: nearMeActive,
      hotspotUsed: activeHotspot?.name,
      filters: tempFilters,
    });
  };

  const resetFilters = () => {
    setTempFilters({});
  };

  const handleClearFilters = () => {
    clearAllFilters();
    deactivateNearMe();
    clearHotspot();
    setPropertyTypeFilter('all');
  };

  // Check if any filters are active
  const hasActiveFilters = Object.keys(filters).some((key) => {
    const value = filters[key as keyof RoomFilters];
    if (key === 'propertyType') return value !== undefined && value !== 'all';
    return value !== undefined && value !== '';
  }) || searchText.trim() !== '' || nearMeActive || !!activeHotspot;

  const originalBarRef = useRef<HTMLDivElement>(null);
  const [originalBarVisible, setOriginalBarVisible] = useState(true);
  const { scrollDirection } = useScrollDirection(5);

  useEffect(() => {
    const el = originalBarRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setOriginalBarVisible(entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const showStickyHeader = !originalBarVisible && scrollDirection === 'up';

  return (
    <Layout>
      <Seo
        title="Find Rooms, PGs & Hostels in Kota | Livenzo"
        description="Search verified rooms, PGs, hostels and BHK flats in Kota near top coaching centres. Filter by rent, facilities and distance."
        path="/find-room"
        image={OG_ROOMS}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Rooms, PGs and hostels for rent in Kota',
          numberOfItems: filteredRooms.length,
          itemListElement: filteredRooms.slice(0, 20).map((r, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: buildRoomJsonLd(r, r.minimum_price ?? r.price)
          }))
        }}
      />
      {/* Sticky Smart Header */}
      <div
        className={cn(
          "fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border/50 shadow-sm transition-transform duration-300 ease-out",
          "md:left-[280px]",
          showStickyHeader ? "translate-y-0" : "-translate-y-full"
        )}
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        <div className="container mx-auto px-4 py-2 max-w-7xl space-y-2">
          {/* Property Type Filter Row */}
          <div className="flex items-center justify-between">
            <PropertyTypeFilter value={propertyTypeFilter} onChange={handlePropertyTypeChange} />
            {hasActiveFilters &&
              <Button
                onClick={handleClearFilters}
                variant="outline"
                size="icon"
                aria-label="Reset all filters"
                className="shrink-0 ml-2 h-8 w-8">
                <RotateCcw className="h-4 w-4" />
              </Button>
            }
          </div>
          {/* Search Row */}
          <div className="flex gap-2">
            <SearchBar
              onOpenSearch={openSearch}
              searchText={searchText}
              onSearchChange={handleSearchChange}
              nearMeActive={nearMeActive}
              nearMeLoading={nearMeLoading}
              onNearMeClick={handleNearMeActivate}
              onNearMeDeactivate={deactivateNearMe}
              hotspotSuggestions={hotspotSuggestions}
              onHotspotQueryChange={updateHotspotSuggestions}
              onHotspotSelect={handleHotspotSelect}
              activeHotspot={activeHotspot}
              onHotspotClear={clearHotspot}
              allHotspots={allHotspots} />
            <div className="block lg:hidden">
              <Button
                variant="outline"
                size="icon"
                aria-label="Open filters"
                onClick={() => setShowMobileFilters(true)}
                className="shrink-0">
                <SlidersHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <h1 className="sr-only">Find rooms, PGs and hostels for rent in Kota</h1>
        {/* Property Type Filter */}
        <div className="flex items-center justify-between mb-4">
          <PropertyTypeFilter value={propertyTypeFilter} onChange={handlePropertyTypeChange} />
          {hasActiveFilters &&
            <Button
              onClick={handleClearFilters}
              variant="outline"
              size="icon"
              aria-label="Reset all filters"
              className="shrink-0 ml-2 h-8 w-8">
              <RotateCcw className="h-4 w-4" />
            </Button>
          }
        </div>
        
        {/* Search and Filter Bar */}
        <div ref={originalBarRef} className="flex gap-2 mb-4">
          <SearchBar
            onOpenSearch={openSearch}
            inputId="room-search-input"
            searchText={searchText}
            onSearchChange={handleSearchChange}
            nearMeActive={nearMeActive}
            nearMeLoading={nearMeLoading}
            onNearMeClick={handleNearMeActivate}
            onNearMeDeactivate={deactivateNearMe}
            hotspotSuggestions={hotspotSuggestions}
            onHotspotQueryChange={updateHotspotSuggestions}
            onHotspotSelect={handleHotspotSelect}
            activeHotspot={activeHotspot}
            onHotspotClear={clearHotspot}
            allHotspots={allHotspots} />
          
          
          {/* Mobile Filter Button */}
          <div className="block lg:hidden">
            <Button
              variant="outline"
              size="icon"
              aria-label="Open filters"
              onClick={() => setShowMobileFilters(true)}
              className="shrink-0">
              
              <SlidersHorizontal className="h-4 w-4" />
            </Button>
            <MobileFilterSheet
              showMobileFilters={showMobileFilters}
              setShowMobileFilters={setShowMobileFilters}
              tempFilters={tempFilters}
              setTempFilters={setTempFilters}
              resetFilters={resetFilters}
              applyFilters={applyFilters} />
            
          </div>
        </div>
        
        {/* Promo Banner Slider */}
        <PromoBannerSlider />

        {/* No rooms empty state */}
        {!isLoading && filteredRooms.length === 0 &&
          <Card className="mb-3 sm:mb-6 overflow-hidden border border-border/60 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-4 sm:p-8">
              <div className="flex flex-col items-center text-center gap-2 sm:gap-5">
                <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-primary/10">
                  <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                </div>
                <div className="space-y-0 sm:space-y-2 max-w-sm">
                  <h2 className="text-lg font-semibold text-foreground tracking-tight">
                    No rooms found
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {searchFeedback.message ?? 'Our team can help you find the right room on WhatsApp.'}
                  </p>
                  {searchFeedback.suggestions && searchFeedback.suggestions.length > 0 &&
                    <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                      {searchFeedback.suggestions.map((suggestion) =>
                        <li key={suggestion}>• {suggestion}</li>
                      )}
                    </ul>
                  }
                </div>
                <Button
                  onClick={() => {
                    const phoneNumber = '917488698970';
                    const message = encodeURIComponent(`Hi, I'm looking for a room.\n\nBudget: ₹____\nLocation: ____\n\nType: Hostel / PG / 1 BHK / 2 BHK\nFor: Boys / Girls`);
                    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
                  }}
                  className="h-11 rounded-full px-6 bg-[#25D366] hover:bg-[#1DA851] text-white font-medium shadow-md hover:shadow-lg transition-all"
                >
                  Chat with Room Expert
                </Button>
              </div>
            </CardContent>
          </Card>
        }

        {/* Near Me Status Messages */}
        {nearMeLoading &&
        <div className="mb-4 p-3 bg-muted rounded-lg text-center text-sm text-muted-foreground">
            📍 Finding rooms near you...
          </div>
        }
        {nearMeActive && !nearMeLoading &&
        <div className="mb-4 p-3 bg-primary/10 rounded-lg text-center text-sm text-primary font-medium">
            📍 Showing rooms near your location
          </div>
        }
        {activeHotspot &&
        <div className="mb-4 p-3 bg-primary/10 rounded-lg text-center text-sm text-primary font-medium">
            📍 Showing rooms near {activeHotspot.name}
          </div>
        }
        {searchFeedback.mode === 'nearby' && searchFeedback.message &&
        <div className="mb-4 p-3 bg-muted rounded-lg text-center text-sm text-muted-foreground">
            {searchFeedback.message}
          </div>
        }
        {nearMeError &&
        <div className="mb-4 p-3 bg-destructive/10 rounded-lg text-center text-sm text-destructive">
            {nearMeError}
          </div>
        }
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Filter Sidebar */}
          <div className="hidden lg:block w-64 shrink-0">
            <FilterSidebar
              tempFilters={tempFilters}
              setTempFilters={setTempFilters}
              resetFilters={resetFilters}
              applyFilters={applyFilters} />
            
          </div>
          
          <div className="flex-1">
            <RoomResults
              isLoading={isLoading}
              filteredRooms={filteredRooms}
              clearFilters={handleClearFilters}
              searchText={searchText}
              searchContext={{ searchQuery: searchText, selectedCategory: propertyTypeFilter }} />
            
          </div>
        </div>
      </div>
      <FullScreenSearch open={searchOpen} initialQuery={activeHotspot?.name ?? searchText} hotspots={allHotspots}
        onHotspotSelect={hotspot => {
          handleHotspotSelect(hotspot);
          setSearchText('');
          closeSearch();
        }}
        onClose={closeSearch} onSearch={query => {
          clearHotspot();
          handleSearchChange(query);
          closeSearch();
        }} />
    </Layout>);

};

export default FindRoom;