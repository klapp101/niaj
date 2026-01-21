import { FestivalConfig } from "./types";

export const initialSchedule: FestivalConfig = {
  name: "Your Event",
  tagline: "is a Joke.",
  dateRange: "MAY 4-10",
  location: "LOS ANGELES",
  days: [
    {
      id: "day-1",
      date: "MAY 04",
      dayName: "MONDAY",
      venues: [
        {
          id: "venue-1",
          name: "THE ELYSIAN THEATER - SKUNK ROOM",
          events: [
            { id: "event-1", time: "8:00pm", name: "Your Friend: Their Special" },
          ],
        },
        {
          id: "venue-2",
          name: "THE ORPHEUM THEATRE",
          events: [
            { id: "event-2", time: "7:00pm", name: "That One Guy" },
          ],
        },
        {
          id: "venue-3",
          name: "THE EGYPTIAN THEATRE",
          events: [
            { id: "event-3", time: "7:00pm", name: "Inside Joke: The Movie Premiere" },
          ],
        },
        {
          id: "venue-4",
          name: "THE ELYSIAN THEATER",
          events: [
            { id: "event-4", time: "7:00pm", name: "Your Mom" },
            { id: "event-5", time: "9:45pm", name: "Stand Up And Embarrass Yourself" },
          ],
        },
        {
          id: "venue-5",
          name: "AVALON HOLLYWOOD",
          events: [
            { id: "event-6", time: "7:00pm", name: "Wrong Turns With Your GPS" },
          ],
        },
        {
          id: "venue-6",
          name: "HOLLYWOOD BOWL",
          events: [
            { id: "event-7", time: "8:00pm", name: "That One Friend and Friends" },
          ],
        },
        {
          id: "venue-7",
          name: "THE REGENT THEATER",
          events: [
            { id: "event-8", time: "7:00pm", name: "Karen: Let Me Speak To The Manager Tour" },
          ],
        },
        {
          id: "venue-8",
          name: "WILSHIRE EBELL THEATRE",
          events: [
            { id: "event-9", time: "7:00pm", name: "The Office Quote-Along" },
          ],
        },
      ],
    },
    {
      id: "day-2",
      date: "MAY 05",
      dayName: "TUESDAY",
      venues: [
        {
          id: "venue-9",
          name: "THE COMEDY STORE",
          events: [
            { id: "event-10", time: "7:00pm", name: "Dad Jokes: Live" },
            { id: "event-11", time: "10:00pm", name: "Late Night Roast" },
          ],
        },
        {
          id: "venue-10",
          name: "LAUGH FACTORY",
          events: [
            { id: "event-12", time: "8:00pm", name: "Work From Home Comedy Hour" },
          ],
        },
        {
          id: "venue-11",
          name: "THE GREEK THEATRE",
          events: [
            { id: "event-13", time: "7:30pm", name: "Millennials vs Boomers" },
          ],
        },
      ],
    },
    {
      id: "day-3",
      date: "MAY 06",
      dayName: "WEDNESDAY",
      venues: [
        {
          id: "venue-12",
          name: "DYNASTY TYPEWRITER",
          events: [
            { id: "event-14", time: "7:00pm", name: "Podcast Live Recording" },
          ],
        },
        {
          id: "venue-13",
          name: "THE FORD",
          events: [
            { id: "event-15", time: "8:00pm", name: "Group Chat: The Musical" },
          ],
        },
      ],
    },
    {
      id: "day-4",
      date: "MAY 07",
      dayName: "THURSDAY",
      venues: [
        {
          id: "venue-14",
          name: "HOLLYWOOD PALLADIUM",
          events: [
            { id: "event-16", time: "7:00pm", name: "Reply All: A Comedy Experience" },
          ],
        },
        {
          id: "venue-15",
          name: "THE WILTERN",
          events: [
            { id: "event-17", time: "8:00pm", name: "Handsome Live" },
            { id: "event-18", time: "10:30pm", name: "After Party Chaos" },
          ],
        },
      ],
    },
    {
      id: "day-5",
      date: "MAY 08",
      dayName: "FRIDAY",
      venues: [
        {
          id: "venue-16",
          name: "KIA FORUM",
          events: [
            { id: "event-19", time: "8:00pm", name: "The Main Event" },
          ],
        },
        {
          id: "venue-17",
          name: "THE BELASCO",
          events: [
            { id: "event-20", time: "7:00pm", name: "Home Made Comedy" },
            { id: "event-21", time: "9:45pm", name: "Raw and Unfiltered" },
          ],
        },
      ],
    },
    {
      id: "day-6",
      date: "MAY 09",
      dayName: "SATURDAY",
      venues: [
        {
          id: "venue-18",
          name: "INTUIT DOME",
          events: [
            { id: "event-22", time: "7:00pm", name: "The Big One" },
          ],
        },
        {
          id: "venue-19",
          name: "THE ROSE BOWL",
          events: [
            { id: "event-23", time: "6:00pm", name: "Outdoor Comedy Festival" },
          ],
        },
      ],
    },
    {
      id: "day-7",
      date: "MAY 10",
      dayName: "SUNDAY",
      venues: [
        {
          id: "venue-20",
          name: "SABAN THEATRE",
          events: [
            { id: "event-24", time: "6:00pm", name: "Closing Night Special" },
          ],
        },
        {
          id: "venue-21",
          name: "THE MASONIC LODGE",
          events: [
            { id: "event-25", time: "7:00pm", name: "Off Book: Improvised Chaos" },
          ],
        },
      ],
    },
  ],
};

