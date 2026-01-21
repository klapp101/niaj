"use client";

import React from "react";
import { useSchedule } from "@/context/ScheduleContext";
import { exportToImage } from "@/lib/export";

type ExportButtonProps = {
  targetRef: React.RefObject<HTMLDivElement | null>;
};

export function ExportButton({ targetRef }: ExportButtonProps) {
  const { setIsExporting, schedule } = useSchedule();

  const handleExport = async () => {
    if (!targetRef.current) return;

    setIsExporting(true);

    // Small delay to allow state to update and re-render
    await new Promise((resolve) => setTimeout(resolve, 100));

    try {
      await exportToImage(targetRef.current, `${schedule.name.replace(/\s+/g, "-")}-schedule.png`);
    } catch (error) {
      console.error("Export failed:", error);
      alert("Failed to export image. Please try again.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <button
      onClick={handleExport}
      className="flex items-center gap-2 px-4 py-2 bg-netflix-red text-white font-medium hover:bg-red-700 transition-colors rounded hide-on-export"
    >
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
          d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
        />
      </svg>
      Download Image
    </button>
  );
}

