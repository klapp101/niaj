"use client";

import React, { useRef } from "react";
import { ScheduleProvider, useSchedule } from "@/context/ScheduleContext";
import { Header } from "@/components/Header";
import { DateTabs } from "@/components/DateTabs";
import { VenueDropdown } from "@/components/VenueDropdown";
import { ScheduleGrid } from "@/components/ScheduleGrid";
import { ExportButton } from "@/components/ExportButton";

function SchedulePageContent() {
  const scheduleRef = useRef<HTMLDivElement>(null);
  const { isExporting } = useSchedule();

  return (
    <div className={`min-h-screen bg-white ${isExporting ? "exporting" : ""}`}>
      {/* Export button - fixed position */}
      <div className="fixed bottom-6 right-6 z-50 hide-on-export">
        <ExportButton targetRef={scheduleRef} />
      </div>

      {/* Instructions banner - hidden on mobile */}
      {!isExporting && (
        <div className="hidden md:block bg-niaj-black text-white text-center py-2 text-sm hide-on-export">
          Click any text to edit • Download your custom schedule as an image
        </div>
      )}

      {/* Header - not included in export */}
      <Header />

      {/* Schedule capture area - this is what gets exported */}
      <div ref={scheduleRef} className="capture-area bg-white">
        <main className={`px-4 md:px-6 py-4 md:py-6 ${isExporting ? "px-6 py-6" : ""}`}>
          {/* Schedule heading */}
          <h1 className={`schedule-heading text-4xl md:text-6xl text-center mb-6 md:mb-8 text-niaj-black ${isExporting ? "text-6xl mb-8" : ""}`}>
            SCHEDULE
          </h1>

          {/* Controls row */}
          <div className="flex flex-col md:flex-row md:items-start gap-4 mb-4">
            <div className={isExporting ? "block" : "hidden md:block"}>
              <VenueDropdown />
            </div>
            <DateTabs />
          </div>

          {/* Schedule grid */}
          <ScheduleGrid />
        </main>
      </div>

      {/* Footer - not included in export */}
      <footer className="hidden md:block border-t border-gray-200 mt-8 py-6 px-6">
        <div className="flex items-center justify-center gap-4 text-sm text-niaj-gray">
          <span>© 2026 Custom Schedule Editor</span>
        </div>
      </footer>
    </div>
  );
}

export default function SchedulePage() {
  return (
    <ScheduleProvider>
      <SchedulePageContent />
    </ScheduleProvider>
  );
}
