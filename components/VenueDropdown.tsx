"use client";

import React, { useState, useRef, useEffect } from "react";
import { useSchedule } from "@/context/ScheduleContext";

export function VenueDropdown() {
  const { getCurrentDay, selectedVenueId, selectVenue, isExporting } = useSchedule();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentDay = getCurrentDay();
  const venues = currentDay?.venues || [];

  const selectedVenue = venues.find((v) => v.id === selectedVenueId);
  const displayText = selectedVenue ? selectedVenue.name : "ALL VENUES";

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (isExporting) {
    return (
      <div className="relative" ref={dropdownRef}>
        <div className="flex items-center gap-2 px-4 py-3 bg-netflix-red text-white min-w-[200px] date-tab">
          <div>
            <div className="text-xs uppercase tracking-wider opacity-80">Select Venue:</div>
            <div className="text-lg font-normal uppercase">{displayText}</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-3 bg-netflix-red text-white min-w-[200px] hover:bg-red-700 transition-colors date-tab"
      >
        <div className="flex-1 text-left">
          <div className="text-xs uppercase tracking-wider opacity-80">Select Venue:</div>
          <div className="text-lg font-normal uppercase">{displayText}</div>
        </div>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className={`w-5 h-5 transition-transform ${isOpen ? "rotate-180" : ""}`}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 shadow-lg z-50 min-w-[250px] max-h-[400px] overflow-y-auto">
          <button
            onClick={() => {
              selectVenue(null);
              setIsOpen(false);
            }}
            className={`w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors text-sm font-medium ${
              selectedVenueId === null ? "bg-gray-100" : ""
            }`}
          >
            All Venues
          </button>
          {venues.map((venue) => (
            <button
              key={venue.id}
              onClick={() => {
                selectVenue(venue.id);
                setIsOpen(false);
              }}
              className={`w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors text-sm ${
                selectedVenueId === venue.id ? "bg-gray-100 font-medium" : ""
              }`}
            >
              {venue.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

