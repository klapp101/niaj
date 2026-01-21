"use client";

import React, { useRef, useState, useEffect } from "react";
import { useSchedule } from "@/context/ScheduleContext";
import { EditableText } from "./EditableText";

export function DateTabs() {
  const { schedule, selectedDayId, selectDay, updateDayDate, updateDayName, isExporting } = useSchedule();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showScrollIndicator, setShowScrollIndicator] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      if (scrollRef.current) {
        const { scrollWidth, clientWidth, scrollLeft } = scrollRef.current;
        setShowScrollIndicator(scrollWidth > clientWidth && scrollLeft < scrollWidth - clientWidth - 10);
      }
    };
    checkScroll();
    window.addEventListener("resize", checkScroll);
    scrollRef.current?.addEventListener("scroll", checkScroll);
    return () => {
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  return (
    <div className="relative flex-1">
      <div
        ref={scrollRef}
        className={`flex items-center gap-1 ${isExporting ? "" : "overflow-x-auto hide-scrollbar"}`}
      >
        {schedule.days.map((day) => {
          const isSelected = day.id === selectedDayId;
          return (
            <button
              key={day.id}
              onClick={() => selectDay(day.id)}
              className={`flex flex-col items-center px-4 py-2 transition-colors date-tab ${
                isExporting ? "min-w-[110px]" : "min-w-[90px] md:min-w-[100px]"
              } ${
                isSelected
                  ? "bg-netflix-red text-white"
                  : "bg-transparent text-niaj-black hover:bg-gray-100"
              }`}
            >
              {isExporting ? (
                <>
                  <span className="text-xs uppercase tracking-wider whitespace-nowrap">{day.dayName}</span>
                  <span className="text-2xl font-normal whitespace-nowrap">{day.date}</span>
                </>
              ) : (
                <>
                  <EditableText
                    value={day.dayName}
                    onSave={(val) => updateDayName(day.id, val)}
                    className="text-xs uppercase tracking-wider"
                  />
                  <EditableText
                    value={day.date}
                    onSave={(val) => updateDayDate(day.id, val)}
                    className="text-xl md:text-2xl font-normal"
                  />
                </>
              )}
            </button>
          );
        })}
      </div>

      {/* Scroll indicator arrow */}
      {showScrollIndicator && !isExporting && (
        <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none md:hidden">
          <div className="bg-gradient-to-l from-white via-white to-transparent pl-8 pr-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5 text-niaj-black"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}

