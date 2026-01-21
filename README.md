# Festival Schedule Editor

A customizable festival schedule editor inspired by the Netflix Is A Joke Fest. Create, edit, and export your own personalized event schedules.

## Features

- **Inline Editing** - Click any text to edit festival names, venues, event times, and show titles
- **Day-by-Day Navigation** - Browse events across multiple days with easy tab navigation
- **Venue Filtering** - Filter the schedule by specific venues or view all at once
- **Export to Image** - Download your custom schedule as a high-resolution PNG image
- **Mobile Responsive** - Optimized layout for both desktop and mobile viewing

## Tech Stack

- [Next.js 16](https://nextjs.org) with App Router
- [React 19](https://react.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)
- [modern-screenshot](https://github.com/nicksrandall/modern-screenshot) for image export

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the schedule editor.

## Usage

1. **Edit Content** - Click on any text (festival name, venue, event time, show name) to edit it
2. **Switch Days** - Use the date tabs to navigate between different days
3. **Filter Venues** - Use the venue dropdown to show events at a specific venue
4. **Export** - Click the "Download Image" button to save your schedule as a PNG

## Project Structure

```
├── app/
│   ├── page.tsx          # Main schedule page
│   ├── layout.tsx        # Root layout with fonts
│   └── globals.css       # Global styles and Tailwind config
├── components/
│   ├── Header.tsx        # Festival header with logo
│   ├── DateTabs.tsx      # Day selection tabs
│   ├── VenueDropdown.tsx # Venue filter dropdown
│   ├── ScheduleGrid.tsx  # Main schedule grid layout
│   ├── VenueRow.tsx      # Individual venue row
│   ├── EventCard.tsx     # Event card component
│   ├── EditableText.tsx  # Inline editable text component
│   └── ExportButton.tsx  # Image export button
├── context/
│   └── ScheduleContext.tsx # Global state management
├── data/
│   ├── types.ts          # TypeScript type definitions
│   └── mockSchedule.ts   # Sample schedule data
└── lib/
    └── export.ts         # Image export utility
```

## License

MIT
