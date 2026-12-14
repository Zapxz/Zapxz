export const MAIN_NAV = [
  { href: "/", label: "Home", icon: "home" as const },
  { href: "/jobs", label: "Find Jobs", icon: "briefcase" as const },
  { href: "/community", label: "Community", icon: "users" as const },
  { href: "/messages", label: "Messages", icon: "message" as const },
  { href: "/profile", label: "Profile", icon: "user" as const },
] as const;

export const POST_JOB_HREF = "/jobs/new";
