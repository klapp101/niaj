"use client";

import React from "react";
import { useSchedule } from "@/context/ScheduleContext";
import { VenueRow } from "./VenueRow";

// Time slots for the header
const TIME_SLOTS = ["6PM", "7PM", "8PM", "9PM", "10PM", "11PM", "12AM"];

export function ScheduleGrid() {
  const { getFilteredVenues, selectedDayId, isExporting } = useSchedule();
  const venues = getFilteredVenues();

  // During export, always show time header; otherwise hide on mobile
  const timeHeaderClass = isExporting
    ? "flex border-b border-gray-300 pb-2 mb-2"
    : "hidden md:flex border-b border-gray-300 pb-2 mb-2";

  return (
    <div className="mt-4">
      {/* Time header - hidden on mobile, visible during export */}
      <div className={timeHeaderClass}>
        <div className="w-[200px] flex-shrink-0" />
        <div className="flex-1 flex justify-between px-2">
          {TIME_SLOTS.map((time) => (
            <span key={time} className="time-header text-niaj-gray">
              {time}
            </span>
          ))}
        </div>
      </div>

      {/* Venue rows */}
      <div className="space-y-0 md:space-y-0">
        {venues.map((venue) => (
          <VenueRow key={venue.id} venue={venue} dayId={selectedDayId} />
        ))}
      </div>

      {venues.length === 0 && (
        <div className="text-center py-12 text-niaj-gray">
          No events scheduled for this day/venue combination.
        </div>
      )}
    </div>
  );
}

