/**
 * Seeds the database with the content scraped from https://www.projectuddeshya.org/
 * Run: npm run db:seed   (wipes content tables first, keeps contact messages)
 */
import { db, schema } from "../src/db";

const settings: Record<string, string> = {
  siteName: "Project Uddeshya",
  tagline: "Art & Soul brings you Project Uddeshya",
  mission:
    "We aim to reinvent and broaden the approach to mental & emotional wellbeing through art and Nature based Activities in Nepal and Abroad.",
  email: "projectuddeshya@gmail.com",
  instagram: "https://www.instagram.com/projectuddeshya/",
  facebook: "https://www.facebook.com/ArtAndSoulNepal/",
  contactCta:
    "Reach out to us and explore how we can support you with our art-based approach to mental health.",
  logo: "/images/logo.png",
  homeHero: "/images/hero-home.jpg",
  homeVideoUrl: "https://www.youtube.com/watch?v=UNT2R3HuxDA",
  homeVideoTitle: "Watch our engagement with community",
  homeVideoCaption: "In collaboration with In Our Hands Program",
  activitiesHero: "",
  portfolioHero: "",
  artSoulHero: "/images/hero-art-soul.jpg",
  teamHero: "/images/hero-team-members.jpg",
  artSoulHeading:
    "Using Art, we work with underprivileged children, offering them a sanctuary where they can laugh and play as well as learn and discover their creative side",
  artSoulIntro:
    "We rise by lifting others and caring for our communities. ART & Soul is a movement of kindness nurturing creativity, education, and sustainable growth across Nepal through scholarships and healing workshops.",
  artSoulProgramTitle: "Projects – Art & Soul Grant and Scholarship Program",
  artSoulImage: "",
  artSoulQuote: "We Rise by lifting others. – Robert Ingersoll",
  artSoulBody: [
    "Children are the future of society, and each child deserves every bit of love, support, and guidance to prosper in life. After the devastating earthquake of 2015, the lives of children and their families were turned upside down; since that tragic ordeal, the Art and Soul Foundation has been relentlessly working in its herculean effort to create a positive change and save the childhood of deprived young souls.",
    "With the ambitious goal of making positive contributions to society, the Art and Soul Foundation grants the Art and Soul Scholarship program providing formal and informal educational support to less fortunate students and their families. Thus far we have successfully awarded scholarships to 71 children from different parts of Nepal including this lively bunch from the beautiful town of Bandipur in historically significant Tanahun district.",
    "Our team feels fortunate to have your continuous support, engagement, and trust in our work throughout the years. We strongly believe that our combined efforts will eventually turn the aspiring youths into the pillars of our nation.",
  ].join("\n\n"),
};

const team = [
  ["Mr Kripendra Amatya", "Art Educator and Researcher"],
  ["Ms Tashi Lahzom", "Filmmaker and Indigenous Climate Activist"],
  ["Ms Sangit Bataju", "Public Health Worker and Registered Nurse"],
  ["Ms Rubina Pradhan", "Counselling Psychologist and Art Educator"],
  ["Ms Shristi Bhandari", "Registered Nurse and Sociologist"],
  ["Ms Susmita Pokharel", "Theater Artist and Social Worker"],
  ["Ms Puja Rai", "Public Health Worker and Counsellor"],
  ["Mr Suraj Silwal", "Educator and Social Worker"],
  ["Ms Sunita Gurung", "Hospitality Professional and Social Worker"],
];

const activities = [
  { title: "Life Project 4 Youth", image: "/images/life-project-4-youth.jpg" },
  { title: "British Council – In Our Hands" },
  { title: "Collaborations During Covid Days" },
  { title: "Naya Kitab" },
  {
    title: "Ichchhakamana Development Forum",
    videoUrl: "https://www.youtube.com/watch?v=oDydu_QqOS0",
  },
];

const highlights = [
  {
    section: "home",
    title: "Achievements",
    body: "Commendation certificate from the UNESCO Asia Pacific Living Heritage Lesson Plan Contest.",
    linkUrl: "https://bit.ly/4aETEP2",
    linkLabel: "View certificate",
  },
  {
    section: "home",
    title: "Sponsorship",
    image: "/images/sponsor-yousician.png",
    body: "Yousician is an incredible application to learn to play music (Guitar, Ukulele, Bass, Piano and Singing) at home, at your own pace, with such ease and enjoyment. Thank you Yousician for supporting our work.",
    linkUrl: "https://yousician.com/",
    linkLabel: "Visit Yousician",
  },
  {
    section: "home",
    title: "Grants",
    body: "So humbled to share that we are 'In Our Hands' prototype grantees this year.",
    linkUrl: "https://shorturl.at/kIT79",
    linkLabel: "In Our Hands programme",
  },
  { section: "focus", title: "Highlights" },
  { section: "focus", title: "Mental Health in the Wider Community" },
  { section: "focus", title: "Mental Health in Schools", image: "/images/mh-school.jpg" },
  { section: "focus", title: "Mental Health in the Workspace" },
];

const events = [
  { title: "Rafting in Trishuli River", location: "Mugling", date: "2026-05-30" },
  { title: "B2B Meeting and Sagarmatha Diwas", location: "Bangkok", date: "2026-05-29" },
  {
    title: "Interaction with Undergraduate Students",
    location: "Subhashree College of Management",
    date: "2026-05-21",
  },
  {
    title: "SEE Pachi K Garne: Student and Parents Counselling and Experience Sharing",
    location: "",
    date: "2026-05-09",
  },
];

async function main() {
  await db.delete(schema.settings);
  await db.delete(schema.teamMembers);
  await db.delete(schema.activities);
  await db.delete(schema.events);
  await db.delete(schema.highlights);
  await db.delete(schema.artworks);

  await db
    .insert(schema.settings)
    .values(Object.entries(settings).map(([key, value]) => ({ key, value })));
  await db
    .insert(schema.teamMembers)
    .values(team.map(([name, role], i) => ({ name, role, sortOrder: i })));
  await db
    .insert(schema.activities)
    .values(activities.map((a, i) => ({ ...a, sortOrder: i })));
  await db
    .insert(schema.highlights)
    .values(highlights.map((h, i) => ({ ...h, sortOrder: i })));
  await db.insert(schema.events).values(events);

  console.log("Seeded.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
