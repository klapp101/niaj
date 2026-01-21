"use client";

import React from "react";
import { Venue } from "@/data/types";
import { useSchedule } from "@/context/ScheduleContext";
import { EditableText } from "./EditableText";
import { EventCard } from "./EventCard";

type VenueRowProps = {
  venue: Venue;
  dayId: string;
};

// Parse time string to hour (e.g., "7:00pm" -> 7, "10:30pm" -> 10.5)
function parseTime(timeStr: string): number {
  const match = timeStr.toLowerCase().match(/(\d+):?(\d*)([ap]m)/);
  if (!match) return 7;
  let hour = parseInt(match[1]);
  const minutes = match[2] ? parseInt(match[2]) : 0;
  const isPM = match[3] === "pm";
  if (isPM && hour !== 12) hour += 12;
  if (!isPM && hour === 12) hour = 0;
  return hour + minutes / 60;
}

// Calculate position based on time (6pm = 0%, 12am = 100%)
function getTimePosition(timeStr: string): number {
  const hour = parseTime(timeStr);
  // 6pm (18) = 0%, 12am (24) = 100%
  const startHour = 18; // 6pm
  const endHour = 24; // 12am
  const position = ((hour - startHour) / (endHour - startHour)) * 100;
  return Math.max(0, Math.min(position, 100));
}

export function VenueRow({ venue, dayId }: VenueRowProps) {
  const { updateVenueName, isExporting } = useSchedule();

  // During export, use desktop layout; otherwise responsive
  const mobileLayoutClass = isExporting ? "hidden" : "md:hidden";
  const desktopLayoutClass = isExporting ? "flex" : "hidden md:flex";

  return (
    <div className="border-b border-gray-200 py-4 md:py-4">
      {/* Mobile layout: stacked (hidden during export) */}
      <div className={mobileLayoutClass}>
        {/* Venue name as header */}
        <div className="mb-3">
          {isExporting ? (
            <span className="venue-name text-xl leading-tight block">{venue.name}</span>
          ) : (
            <EditableText
              value={venue.name}
              onSave={(val) => updateVenueName(dayId, venue.id, val)}
              className="venue-name text-xl leading-tight"
            />
          )}
        </div>
        {/* Events stacked full width */}
        <div className="space-y-3">
          {venue.events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              dayId={dayId}
              venueId={venue.id}
              isMobile
            />
          ))}
        </div>
      </div>

      {/* Desktop layout: side by side (always visible during export) */}
      <div className={desktopLayoutClass}>
        {/* Venue name column */}
        <div className="w-[200px] flex-shrink-0 pr-4">
          {isExporting ? (
            <span className="venue-name text-lg leading-tight block">{venue.name}</span>
          ) : (
            <EditableText
              value={venue.name}
              onSave={(val) => updateVenueName(dayId, venue.id, val)}
              className="venue-name text-lg leading-tight"
            />
          )}
        </div>

        {/* Events timeline */}
        <div className="flex-1 relative min-h-[80px]">
          {/* Events positioned by time */}
          <div className="flex gap-2">
            {venue.events.map((event, index) => (
              <div
                key={event.id}
                style={{
                  marginLeft: index === 0
                    ? `${getTimePosition(event.time)}%`
                    : undefined,
                }}
              >
                <EventCard
                  event={event}
                  dayId={dayId}
                  venueId={venue.id}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

