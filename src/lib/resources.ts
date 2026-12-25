import { schema } from "@/db";

export type FieldType = "text" | "textarea" | "image" | "url" | "date" | "number" | "select";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: { value: string; label: string }[];
  help?: string;
};

export type Resource = {
  key: string;
  label: string;
  singular: string;
  table:
    | typeof schema.teamMembers
    | typeof schema.activities
    | typeof schema.events
    | typeof schema.highlights
    | typeof schema.artworks;
  fields: Field[];
  /** Columns shown in the admin list view. */
  listColumns: string[];
  orderBy: "sortOrder" | "date";
};

const sortOrder: Field = {
  name: "sortOrder",
  label: "Sort order",
  type: "number",
  help: "Lower numbers show first.",
};

export const resources: Record<string, Resource> = {
  team: {
    key: "team",
    label: "Team members",
    singular: "Team member",
    table: schema.teamMembers,
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "role", label: "Role / title", type: "text" },
      { name: "bio", label: "Short bio", type: "textarea" },
      { name: "photo", label: "Photo", type: "image" },
      sortOrder,
    ],
    listColumns: ["name", "role"],
    orderBy: "sortOrder",
  },
  activities: {
    key: "activities",
    label: "Activities",
    singular: "Activity",
    table: schema.activities,
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea" },
      { name: "image", label: "Image", type: "image" },
      { name: "videoUrl", label: "YouTube URL", type: "url" },
      sortOrder,
    ],
    listColumns: ["title"],
    orderBy: "sortOrder",
  },
  events: {
    key: "events",
    label: "Events",
    singular: "Event",
    table: schema.events,
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "location", label: "Location", type: "text" },
      { name: "date", label: "Date", type: "date", required: true },
      { name: "description", label: "Description", type: "textarea" },
    ],
    listColumns: ["date", "title", "location"],
    orderBy: "date",
  },
  highlights: {
    key: "highlights",
    label: "Highlights",
    singular: "Highlight",
    table: schema.highlights,
    fields: [
      {
        name: "section",
        label: "Shown on",
        type: "select",
        options: [
          { value: "home", label: "Home page (Achievements, Sponsorship, Grants…)" },
          { value: "focus", label: "Team page (focus areas)" },
        ],
      },
      { name: "title", label: "Title", type: "text", required: true },
      { name: "body", label: "Text", type: "textarea" },
      { name: "image", label: "Image", type: "image" },
      { name: "linkUrl", label: "Link URL", type: "url" },
      { name: "linkLabel", label: "Link label", type: "text" },
      sortOrder,
    ],
    listColumns: ["section", "title"],
    orderBy: "sortOrder",
  },
  artworks: {
    key: "artworks",
    label: "Artist portfolio",
    singular: "Artwork",
    table: schema.artworks,
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "artist", label: "Artist", type: "text" },
      { name: "year", label: "Year", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "image", label: "Image", type: "image" },
      sortOrder,
    ],
    listColumns: ["title", "artist", "year"],
    orderBy: "sortOrder",
  },
};

/** Site-copy keys editable on /admin/settings, grouped. */
export const settingGroups: { title: string; fields: Field[] }[] = [
  {
    title: "General",
    fields: [
      { name: "siteName", label: "Site name", type: "text" },
      { name: "tagline", label: "Tagline", type: "text" },
      { name: "logo", label: "Logo", type: "image" },
      { name: "email", label: "Contact email", type: "text" },
      { name: "instagram", label: "Instagram URL", type: "url" },
      { name: "facebook", label: "Facebook URL", type: "url" },
      { name: "contactCta", label: "Contact call-to-action", type: "textarea" },
    ],
  },
  {
    title: "Home page",
    fields: [
      { name: "homeHero", label: "Hero image", type: "image" },
      { name: "mission", label: "Mission statement", type: "textarea" },
      { name: "homeVideoTitle", label: "Video section title", type: "text" },
      { name: "homeVideoCaption", label: "Video caption", type: "text" },
      { name: "homeVideoUrl", label: "YouTube URL", type: "url" },
    ],
  },
  {
    title: "Page banners",
    fields: [
      { name: "activitiesHero", label: "Activities banner", type: "image" },
      { name: "portfolioHero", label: "Artist portfolio banner", type: "image" },
      { name: "artSoulHero", label: "Art & Soul banner", type: "image" },
      { name: "teamHero", label: "Team banner", type: "image" },
    ],
  },
  {
    title: "Art & Soul page",
    fields: [
      { name: "artSoulHeading", label: "Heading", type: "textarea" },
      { name: "artSoulIntro", label: "Intro", type: "textarea" },
      { name: "artSoulProgramTitle", label: "Program title", type: "text" },
      { name: "artSoulImage", label: "Program image", type: "image" },
      { name: "artSoulQuote", label: "Quote", type: "text" },
      {
        name: "artSoulBody",
        label: "Body",
        type: "textarea",
        help: "Separate paragraphs with a blank line.",
      },
    ],
  },
];
