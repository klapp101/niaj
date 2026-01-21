export type Event = {
  id: string;
  time: string; // "7:00pm"
  name: string;
};

export type Venue = {
  id: string;
  name: string;
  events: Event[];
};

export type DaySchedule = {
  id: string;
  date: string; // "MAY 04"
  dayName: string; // "MONDAY"
  venues: Venue[];
};

export type FestivalConfig = {
  name: string;
  tagline: string;
  dateRange: string;
  location: string;
  days: DaySchedule[];
};

