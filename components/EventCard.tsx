"use client";

import React from "react";
import { Event } from "@/data/types";
import { useSchedule } from "@/context/ScheduleContext";
import { EditableText } from "./EditableText";

type EventCardProps = {
  event: Event;
  dayId: string;
  venueId: string;
  isMobile?: boolean;
};

export function EventCard({ event, dayId, venueId, isMobile }: EventCardProps) {
  const { updateEventName, updateEventTime, isExporting } = useSchedule();

  return (
    <div className={isMobile ? "event-card-mobile" : "event-card flex-shrink-0"}>
      {/* Time header */}
      <div className="bg-netflix-red text-white px-3 py-1">
        {isExporting ? (
          <span className="text-sm font-medium">{event.time}</span>
        ) : (
          <EditableText
            value={event.time}
            onSave={(val) => updateEventTime(dayId, venueId, event.id, val)}
            className="text-sm font-medium"
          />
        )}
      </div>
      {/* Event name */}
      <div className={`bg-niaj-black text-white px-3 py-3 ${isMobile ? "min-h-[50px]" : "min-h-[60px]"}`}>
        {isExporting ? (
          <span className="text-sm leading-tight block">{event.name}</span>
        ) : (
          <EditableText
            value={event.name}
            onSave={(val) => updateEventName(dayId, venueId, event.id, val)}
            className="text-sm leading-tight"
          />
        )}
      </div>
    </div>
  );
}

