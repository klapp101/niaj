"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { FestivalConfig, DaySchedule, Venue, Event } from "@/data/types";
import { initialSchedule } from "@/data/mockSchedule";

type ScheduleContextType = {
  schedule: FestivalConfig;
  selectedDayId: string;
  selectedVenueId: string | null;
  isExporting: boolean;
  
  // Festival config updates
  updateFestivalName: (name: string) => void;
  updateFestivalTagline: (tagline: string) => void;
  updateFestivalDateRange: (dateRange: string) => void;
  updateFestivalLocation: (location: string) => void;
  
  // Day updates
  updateDayDate: (dayId: string, date: string) => void;
  updateDayName: (dayId: string, dayName: string) => void;
  selectDay: (dayId: string) => void;
  
  // Venue updates
  updateVenueName: (dayId: string, venueId: string, name: string) => void;
  selectVenue: (venueId: string | null) => void;
  
  // Event updates
  updateEventName: (dayId: string, venueId: string, eventId: string, name: string) => void;
  updateEventTime: (dayId: string, venueId: string, eventId: string, time: string) => void;
  
  // Export
  setIsExporting: (exporting: boolean) => void;
  
  // Get current day
  getCurrentDay: () => DaySchedule | undefined;
  getFilteredVenues: () => Venue[];
};

const ScheduleContext = createContext<ScheduleContextType | undefined>(undefined);

export function ScheduleProvider({ children }: { children: React.ReactNode }) {
  const [schedule, setSchedule] = useState<FestivalConfig>(initialSchedule);
  const [selectedDayId, setSelectedDayId] = useState<string>(initialSchedule.days[0]?.id || "");
  const [selectedVenueId, setSelectedVenueId] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  // Festival config updates
  const updateFestivalName = useCallback((name: string) => {
    setSchedule((prev) => ({ ...prev, name }));
  }, []);

  const updateFestivalTagline = useCallback((tagline: string) => {
    setSchedule((prev) => ({ ...prev, tagline }));
  }, []);

  const updateFestivalDateRange = useCallback((dateRange: string) => {
    setSchedule((prev) => ({ ...prev, dateRange }));
  }, []);

  const updateFestivalLocation = useCallback((location: string) => {
    setSchedule((prev) => ({ ...prev, location }));
  }, []);

  // Day updates
  const updateDayDate = useCallback((dayId: string, date: string) => {
    setSchedule((prev) => ({
      ...prev,
      days: prev.days.map((day) =>
        day.id === dayId ? { ...day, date } : day
      ),
    }));
  }, []);

  const updateDayName = useCallback((dayId: string, dayName: string) => {
    setSchedule((prev) => ({
      ...prev,
      days: prev.days.map((day) =>
        day.id === dayId ? { ...day, dayName } : day
      ),
    }));
  }, []);

  const selectDay = useCallback((dayId: string) => {
    setSelectedDayId(dayId);
  }, []);

  // Venue updates
  const updateVenueName = useCallback((dayId: string, venueId: string, name: string) => {
    setSchedule((prev) => ({
      ...prev,
      days: prev.days.map((day) =>
        day.id === dayId
          ? {
              ...day,
              venues: day.venues.map((venue) =>
                venue.id === venueId ? { ...venue, name } : venue
              ),
            }
          : day
      ),
    }));
  }, []);

  const selectVenue = useCallback((venueId: string | null) => {
    setSelectedVenueId(venueId);
  }, []);

  // Event updates
  const updateEventName = useCallback(
    (dayId: string, venueId: string, eventId: string, name: string) => {
      setSchedule((prev) => ({
        ...prev,
        days: prev.days.map((day) =>
          day.id === dayId
            ? {
                ...day,
                venues: day.venues.map((venue) =>
                  venue.id === venueId
                    ? {
                        ...venue,
                        events: venue.events.map((event) =>
                          event.id === eventId ? { ...event, name } : event
                        ),
                      }
                    : venue
                ),
              }
            : day
        ),
      }));
    },
    []
  );

  const updateEventTime = useCallback(
    (dayId: string, venueId: string, eventId: string, time: string) => {
      setSchedule((prev) => ({
        ...prev,
        days: prev.days.map((day) =>
          day.id === dayId
            ? {
                ...day,
                venues: day.venues.map((venue) =>
                  venue.id === venueId
                    ? {
                        ...venue,
                        events: venue.events.map((event) =>
                          event.id === eventId ? { ...event, time } : event
                        ),
                      }
                    : venue
                ),
              }
            : day
        ),
      }));
    },
    []
  );

  // Get current day
  const getCurrentDay = useCallback(() => {
    return schedule.days.find((day) => day.id === selectedDayId);
  }, [schedule.days, selectedDayId]);

  // Get filtered venues (by selected venue or all)
  const getFilteredVenues = useCallback(() => {
    const currentDay = getCurrentDay();
    if (!currentDay) return [];
    if (selectedVenueId === null) return currentDay.venues;
    return currentDay.venues.filter((v) => v.id === selectedVenueId);
  }, [getCurrentDay, selectedVenueId]);

  return (
    <ScheduleContext.Provider
      value={{
        schedule,
        selectedDayId,
        selectedVenueId,
        isExporting,
        updateFestivalName,
        updateFestivalTagline,
        updateFestivalDateRange,
        updateFestivalLocation,
        updateDayDate,
        updateDayName,
        selectDay,
        updateVenueName,
        selectVenue,
        updateEventName,
        updateEventTime,
        setIsExporting,
        getCurrentDay,
        getFilteredVenues,
      }}
    >
      {children}
    </ScheduleContext.Provider>
  );
}

export function useSchedule() {
  const context = useContext(ScheduleContext);
  if (context === undefined) {
    throw new Error("useSchedule must be used within a ScheduleProvider");
  }
  return context;
}

