"use client";

import React from "react";
import { useSchedule } from "@/context/ScheduleContext";
import { EditableText } from "./EditableText";

export function Header() {
  const {
    schedule,
    updateFestivalName,
    updateFestivalTagline,
    updateFestivalDateRange,
    updateFestivalLocation,
    isExporting,
  } = useSchedule();

  // During export, always show header; otherwise hide on mobile
  const headerClass = isExporting
    ? "flex items-center justify-between px-6 py-4 bg-white border-b border-gray-100"
    : "hidden md:flex items-center justify-between px-6 py-4 bg-white border-b border-gray-100";

  return (
    <header className={headerClass}>
      {/* Logo */}
      <div className="flex items-center gap-8">
        <div className="bg-netflix-red px-3 py-2 text-white logo-text">
          <EditableText
            value={schedule.name}
            onSave={updateFestivalName}
            className="text-2xl font-normal tracking-tight block"
          />
          <EditableText
            value={schedule.tagline}
            onSave={updateFestivalTagline}
            className="text-lg font-normal tracking-tight block"
          />
        </div>

        {/* Nav links - static for display */}
        {!isExporting && (
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold tracking-wide uppercase">
            <span className="text-niaj-black">Schedule</span>
            <span className="text-niaj-gray">Artists</span>
            <span className="text-niaj-gray">Venues</span>
            <span className="text-niaj-gray">Featured Shows</span>
          </nav>
        )}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {!isExporting && (
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
              />
            </svg>
          </button>
        )}
        <div className="text-right date-tab">
          <EditableText
            value={schedule.dateRange}
            onSave={updateFestivalDateRange}
            className="text-2xl font-normal tracking-tight block text-niaj-black"
          />
          <EditableText
            value={schedule.location}
            onSave={updateFestivalLocation}
            className="text-sm font-normal tracking-wider block text-niaj-black"
          />
        </div>
      </div>
    </header>
  );
}

