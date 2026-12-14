import type {
  Conversation,
  Job,
  JobApplication,
  Message,
  Post,
  PostComment,
  Profile,
  Review,
} from "@/types/neighborly";

/** Current demo session user (mock auth). */
export const CURRENT_USER_ID = "user-maya";

export const profiles: Profile[] = [
  {
    id: "user-maya",
    displayName: "Maya Chen",
    bio: "Riverside neighbor who loves weekend projects and helping folks move. Happy to lend a hand or post a job when life gets busy.",
    avatarHue: 152,
    neighborhood: "Riverside",
    city: "Boulder",
    isAvailableWorker: true,
    services: ["Yard Work", "Moving Help", "Errands"],
    createdAt: "2025-03-12T10:00:00Z",
  },
  {
    id: "user-jordan",
    displayName: "Jordan Blake",
    bio: "Handyman evenings and weekends. Tools ready, careful with older homes.",
    avatarHue: 210,
    neighborhood: "Mapleton Hill",
    city: "Boulder",
    isAvailableWorker: true,
    services: ["Handyman", "Moving Help"],
    createdAt: "2025-01-08T14:20:00Z",
  },
  {
    id: "user-priya",
    displayName: "Priya Nair",
    bio: "Pet sitter and plant waterer for the west side. Soft spot for anxious pups.",
    avatarHue: 28,
    neighborhood: "West End",
    city: "Boulder",
    isAvailableWorker: true,
    services: ["Pet Care", "Errands"],
    createdAt: "2025-05-22T09:15:00Z",
  },
  {
    id: "user-sam",
    displayName: "Sam Ortiz",
    bio: "New to the block — looking for help with a one-time garage cleanout.",
    avatarHue: 340,
    neighborhood: "Riverside",
    city: "Boulder",
    isAvailableWorker: false,
    services: [],
    createdAt: "2025-11-02T16:40:00Z",
  },
  {
    id: "user-elena",
    displayName: "Elena Vos",
    bio: "Deep clean specialist for move-outs and spring resets. Eco-friendly products.",
    avatarHue: 280,
    neighborhood: "Table Mesa",
    city: "Boulder",
    isAvailableWorker: true,
    services: ["Cleaning"],
    createdAt: "2024-11-18T11:00:00Z",
  },
  {
    id: "user-chris",
    displayName: "Chris Park",
    bio: "Tech help for parents and neighbors — printers, Wi‑Fi, photo backups.",
    avatarHue: 190,
    neighborhood: "North Boulder",
    city: "Boulder",
    isAvailableWorker: true,
    services: ["Tech Help"],
    createdAt: "2025-02-04T08:30:00Z",
  },
];

export const jobs: Job[] = [
  {
    id: "job-1",
    posterId: "user-sam",
    title: "Garage cleanout before moving day",
    description:
      "Need two people to help sort donations, haul bags to the curb, and break down cardboard. Ladder and gloves welcome. Should take about 3 hours Saturday morning.",
    categoryId: "cat-moving",
    budgetCents: 12000,
    budgetType: "fixed",
    status: "open",
    neighborhood: "Riverside",
    city: "Boulder",
    scheduledFor: "2026-12-18T15:00:00Z",
    assignedWorkerId: null,
    createdAt: "2026-12-10T18:22:00Z",
    photoLabels: ["Cluttered garage corner", "Donation pile"],
  },
  {
    id: "job-2",
    posterId: "user-maya",
    title: "Front yard leaf rake + bag",
    description:
      "Maple leaves covering the front walk and flower beds. Bags provided. Happy if someone can also sweep the driveway.",
    categoryId: "cat-yard",
    budgetCents: 4500,
    budgetType: "fixed",
    status: "open",
    neighborhood: "Riverside",
    city: "Boulder",
    scheduledFor: "2026-12-16T17:00:00Z",
    assignedWorkerId: null,
    createdAt: "2026-12-11T12:05:00Z",
  },
  {
    id: "job-3",
    posterId: "user-elena",
    title: "Mount floating shelves in living room",
    description:
      "Three oak shelves already purchased. Need someone comfortable finding studs in plaster walls. Leveling is important — I have a laser level you can use.",
    categoryId: "cat-handyman",
    budgetCents: 7500,
    budgetType: "fixed",
    status: "open",
    neighborhood: "Table Mesa",
    city: "Boulder",
    scheduledFor: null,
    assignedWorkerId: null,
    createdAt: "2026-12-09T20:11:00Z",
  },
  {
    id: "job-4",
    posterId: "user-chris",
    title: "Weekend dog walking while I'm out of town",
    description:
      "Friendly 40lb mutt needs two 30-minute walks per day Saturday–Monday. Key under the mat; food and leash by the door. Neighborhood walk only — no dog parks.",
    categoryId: "cat-pet",
    budgetCents: 2500,
    budgetType: "hourly",
    status: "open",
    neighborhood: "North Boulder",
    city: "Boulder",
    scheduledFor: "2026-12-17T14:00:00Z",
    assignedWorkerId: null,
    createdAt: "2026-12-08T09:40:00Z",
  },
  {
    id: "job-5",
    posterId: "user-priya",
    title: "Help set up new Wi‑Fi router",
    description:
      "ISP left a new mesh kit. Need someone to place nodes, connect printer, and show me the basics. Older duplex — signal is weak upstairs.",
    categoryId: "cat-tech",
    budgetCents: null,
    budgetType: "negotiable",
    status: "open",
    neighborhood: "West End",
    city: "Boulder",
    scheduledFor: null,
    assignedWorkerId: null,
    createdAt: "2026-12-12T07:55:00Z",
  },
  {
    id: "job-6",
    posterId: "user-jordan",
    title: "Move-out deep clean (1BR)",
    description:
      "Studio + loft. Kitchen, bath, floors, and fridge. Supplies on site; bring microfiber cloths if you prefer your own.",
    categoryId: "cat-cleaning",
    budgetCents: 16000,
    budgetType: "fixed",
    status: "assigned",
    neighborhood: "Mapleton Hill",
    city: "Boulder",
    scheduledFor: "2026-12-14T16:00:00Z",
    assignedWorkerId: "user-elena",
    createdAt: "2026-12-05T15:30:00Z",
  },
  {
    id: "job-7",
    posterId: "user-sam",
    title: "Grocery run for recovering neighbor",
    description:
      "Need someone to pick up a short list from King Soopers and drop at my door. List includes produce and two frozen meals. Receipt reimbursed separately.",
    categoryId: "cat-errands",
    budgetCents: 3000,
    budgetType: "fixed",
    status: "completed",
    neighborhood: "Riverside",
    city: "Boulder",
    scheduledFor: "2026-11-28T18:00:00Z",
    assignedWorkerId: "user-maya",
    createdAt: "2026-11-26T11:00:00Z",
  },
  {
    id: "job-8",
    posterId: "user-elena",
    title: "Trim hedge along side fence",
    description:
      "Boxwood hedge ~30ft. Electric trimmer available. Clippings go in the green bin.",
    categoryId: "cat-yard",
    budgetCents: 6000,
    budgetType: "fixed",
    status: "open",
    neighborhood: "Table Mesa",
    city: "Boulder",
    scheduledFor: "2026-12-19T16:00:00Z",
    assignedWorkerId: null,
    createdAt: "2026-12-11T21:18:00Z",
  },
];

export const applications: JobApplication[] = [
  {
    id: "app-1",
    jobId: "job-1",
    applicantId: "user-jordan",
    message: "I have a truck and can bring a second set of hands if needed.",
    status: "pending",
    createdAt: "2026-12-11T08:00:00Z",
  },
  {
    id: "app-2",
    jobId: "job-6",
    applicantId: "user-elena",
    message: "I can start mid-morning and finish before noon.",
    status: "accepted",
    createdAt: "2026-12-06T10:12:00Z",
  },
  {
    id: "app-3",
    jobId: "job-7",
    applicantId: "user-maya",
    message: "Happy to grab this on my way home from work.",
    status: "accepted",
    createdAt: "2026-11-26T14:22:00Z",
  },
];

export const reviews: Review[] = [
  {
    id: "rev-1",
    jobId: "job-7",
    reviewerId: "user-sam",
    revieweeId: "user-maya",
    rating: 5,
    body: "Maya picked up everything on the list and texted when she arrived. Made a rough week easier.",
    createdAt: "2026-11-29T19:00:00Z",
  },
  {
    id: "rev-2",
    jobId: "job-7",
    reviewerId: "user-maya",
    revieweeId: "user-sam",
    rating: 5,
    body: "Clear list, easy parking, and quick reimbursement. Would help again anytime.",
    createdAt: "2026-11-29T20:10:00Z",
  },
];

export const posts: Post[] = [
  {
    id: "post-1",
    authorId: "user-priya",
    body: "Lost orange tabby near 9th & Alpine — collar says ‘Mango’. If you spot him, message me. Treats + gratitude ready.",
    imageLabel: "Orange tabby on porch",
    createdAt: "2026-12-12T15:40:00Z",
  },
  {
    id: "post-2",
    authorId: "user-jordan",
    body: "Free mulch leftover from a landscaping job — about six bags by my curb on Mapleton until Thursday.",
    imageLabel: null,
    createdAt: "2026-12-11T22:05:00Z",
  },
  {
    id: "post-3",
    authorId: "user-maya",
    body: "Anyone have a folding table I can borrow for a block potluck Sunday? I’ll return it Monday morning with cookies.",
    imageLabel: null,
    createdAt: "2026-12-10T18:30:00Z",
  },
  {
    id: "post-4",
    authorId: "user-chris",
    body: "Hosting a free ‘backup your phone photos’ hour at the library annex Saturday 2–3pm. Bring a cable if you have one.",
    imageLabel: "Laptop and phone cables",
    createdAt: "2026-12-09T13:15:00Z",
  },
];

export const comments: PostComment[] = [
  {
    id: "cmt-1",
    postId: "post-1",
    authorId: "user-elena",
    body: "Sharing to the Table Mesa group chat — hope Mango turns up soon.",
    createdAt: "2026-12-12T16:02:00Z",
  },
  {
    id: "cmt-2",
    postId: "post-1",
    authorId: "user-maya",
    body: "I’ll keep an eye out on my evening walk.",
    createdAt: "2026-12-12T16:40:00Z",
  },
  {
    id: "cmt-3",
    postId: "post-2",
    authorId: "user-sam",
    body: "Grabbing two bags this evening — thanks!",
    createdAt: "2026-12-11T23:10:00Z",
  },
];

/** Seed like counts keyed by post id (demo baseline). */
export const seedLikes: Record<string, string[]> = {
  "post-1": ["user-maya", "user-elena", "user-jordan", "user-chris"],
  "post-2": ["user-sam", "user-maya"],
  "post-3": ["user-priya"],
  "post-4": ["user-jordan", "user-elena", "user-sam"],
};

export const conversations: Conversation[] = [
  {
    id: "conv-1",
    jobId: "job-1",
    memberIds: ["user-maya", "user-jordan"],
    createdAt: "2026-12-11T09:00:00Z",
  },
  {
    id: "conv-2",
    jobId: "job-7",
    memberIds: ["user-maya", "user-sam"],
    createdAt: "2026-11-26T15:00:00Z",
  },
  {
    id: "conv-3",
    jobId: null,
    memberIds: ["user-maya", "user-priya"],
    createdAt: "2026-12-08T19:20:00Z",
  },
];

export const messages: Message[] = [
  {
    id: "msg-1",
    conversationId: "conv-1",
    senderId: "user-jordan",
    body: "Hey Maya — saw Sam’s garage cleanout. Want to team up Saturday?",
    createdAt: "2026-12-11T09:05:00Z",
    readAt: "2026-12-11T09:20:00Z",
  },
  {
    id: "msg-2",
    conversationId: "conv-1",
    senderId: "user-maya",
    body: "Yes! I can bring bags and a dolly. Meet at 9?",
    createdAt: "2026-12-11T09:22:00Z",
    readAt: "2026-12-11T09:30:00Z",
  },
  {
    id: "msg-3",
    conversationId: "conv-1",
    senderId: "user-jordan",
    body: "Perfect. I’ll bring the truck.",
    createdAt: "2026-12-11T09:31:00Z",
    readAt: null,
  },
  {
    id: "msg-4",
    conversationId: "conv-2",
    senderId: "user-sam",
    body: "Thanks again for the grocery run — receipt is in your Venmo notes.",
    createdAt: "2026-11-28T21:00:00Z",
    readAt: "2026-11-28T21:15:00Z",
  },
  {
    id: "msg-5",
    conversationId: "conv-2",
    senderId: "user-maya",
    body: "Glad I could help. Hope you’re feeling better!",
    createdAt: "2026-11-28T21:18:00Z",
    readAt: "2026-11-28T21:40:00Z",
  },
  {
    id: "msg-6",
    conversationId: "conv-3",
    senderId: "user-priya",
    body: "Still looking for that folding table for Sunday?",
    createdAt: "2026-12-10T19:00:00Z",
    readAt: "2026-12-10T19:30:00Z",
  },
  {
    id: "msg-7",
    conversationId: "conv-3",
    senderId: "user-maya",
    body: "Yes — anything 4ft or wider works. Cookies promised!",
    createdAt: "2026-12-10T19:35:00Z",
    readAt: null,
  },
];

export function getProfile(id: string) {
  return profiles.find((p) => p.id === id);
}

export function getJob(id: string) {
  return jobs.find((j) => j.id === id);
}

export const NEIGHBORHOODS = [
  "Riverside",
  "Mapleton Hill",
  "West End",
  "Table Mesa",
  "North Boulder",
] as const;
