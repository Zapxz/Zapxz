"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  applications as seedApplications,
  comments as seedComments,
  CURRENT_USER_ID,
  jobs as seedJobs,
  messages as seedMessages,
  posts as seedPosts,
  seedLikes,
} from "@/lib/mock/data";
import type {
  Job,
  JobApplication,
  Message,
  Post,
  PostComment,
} from "@/types/neighborly";

export type ToastTone = "info" | "success" | "error";

export interface Toast {
  id: string;
  message: string;
  tone: ToastTone;
}

interface DemoStore {
  currentUserId: string;
  jobs: Job[];
  posts: Post[];
  comments: PostComment[];
  likesByPost: Record<string, string[]>;
  applications: JobApplication[];
  messages: Message[];
  toasts: Toast[];
  pushToast: (message: string, tone?: ToastTone) => void;
  dismissToast: (id: string) => void;
  toggleLike: (postId: string) => void;
  addComment: (postId: string, body: string) => void;
  addPost: (body: string, imageLabel: string | null) => void;
  applyToJob: (jobId: string, message: string) => { ok: boolean; error?: string };
  addJob: (job: Omit<Job, "id" | "createdAt" | "status" | "assignedWorkerId" | "posterId">) => Job;
  sendMessage: (conversationId: string, body: string) => void;
  hasApplied: (jobId: string) => boolean;
}

const DemoContext = createContext<DemoStore | null>(null);

function uid(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [jobs, setJobs] = useState<Job[]>(seedJobs);
  const [posts, setPosts] = useState<Post[]>(seedPosts);
  const [comments, setComments] = useState<PostComment[]>(seedComments);
  const [likesByPost, setLikes] = useState<Record<string, string[]>>(seedLikes);
  const [applications, setApplications] =
    useState<JobApplication[]>(seedApplications);
  const [messages, setMessages] = useState<Message[]>(seedMessages);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (message: string, tone: ToastTone = "info") => {
      const id = uid("toast");
      setToasts((prev) => [...prev, { id, message, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    [],
  );

  const toggleLike = useCallback(
    (postId: string) => {
      setLikes((prev) => {
        const current = prev[postId] ?? [];
        const liked = current.includes(CURRENT_USER_ID);
        const next = liked
          ? current.filter((id) => id !== CURRENT_USER_ID)
          : [...current, CURRENT_USER_ID];
        return { ...prev, [postId]: next };
      });
      pushToast("Demo only — likes aren’t saved to a server yet.", "info");
    },
    [pushToast],
  );

  const addComment = useCallback(
    (postId: string, body: string) => {
      const trimmed = body.trim();
      if (!trimmed) return;
      setComments((prev) => [
        ...prev,
        {
          id: uid("cmt"),
          postId,
          authorId: CURRENT_USER_ID,
          body: trimmed,
          createdAt: new Date().toISOString(),
        },
      ]);
      pushToast("Comment added in this demo session.", "success");
    },
    [pushToast],
  );

  const addPost = useCallback(
    (body: string, imageLabel: string | null) => {
      const trimmed = body.trim();
      if (!trimmed) return;
      const post: Post = {
        id: uid("post"),
        authorId: CURRENT_USER_ID,
        body: trimmed,
        imageLabel,
        createdAt: new Date().toISOString(),
      };
      setPosts((prev) => [post, ...prev]);
      setLikes((prev) => ({ ...prev, [post.id]: [] }));
      pushToast("Post published in demo mode.", "success");
    },
    [pushToast],
  );

  const hasApplied = useCallback(
    (jobId: string) =>
      applications.some(
        (a) =>
          a.jobId === jobId &&
          a.applicantId === CURRENT_USER_ID &&
          a.status !== "withdrawn",
      ),
    [applications],
  );

  const applyToJob = useCallback(
    (jobId: string, message: string) => {
      const trimmed = message.trim();
      if (trimmed.length < 8) {
        return {
          ok: false,
          error: "Add a short note (at least 8 characters).",
        };
      }
      if (hasApplied(jobId)) {
        return { ok: false, error: "You already showed interest in this job." };
      }
      setApplications((prev) => [
        ...prev,
        {
          id: uid("app"),
          jobId,
          applicantId: CURRENT_USER_ID,
          message: trimmed,
          status: "pending",
          createdAt: new Date().toISOString(),
        },
      ]);
      pushToast("Interest sent — demo only, no notifications yet.", "success");
      return { ok: true };
    },
    [hasApplied, pushToast],
  );

  const addJob = useCallback(
    (
      input: Omit<
        Job,
        "id" | "createdAt" | "status" | "assignedWorkerId" | "posterId"
      >,
    ) => {
      const job: Job = {
        ...input,
        id: uid("job"),
        posterId: CURRENT_USER_ID,
        status: "open",
        assignedWorkerId: null,
        createdAt: new Date().toISOString(),
      };
      setJobs((prev) => [job, ...prev]);
      pushToast("Job posted in demo mode.", "success");
      return job;
    },
    [pushToast],
  );

  const sendMessage = useCallback(
    (conversationId: string, body: string) => {
      const trimmed = body.trim();
      if (!trimmed) return;
      setMessages((prev) => [
        ...prev,
        {
          id: uid("msg"),
          conversationId,
          senderId: CURRENT_USER_ID,
          body: trimmed,
          createdAt: new Date().toISOString(),
          readAt: null,
        },
      ]);
      pushToast("Message sent in this demo thread.", "success");
    },
    [pushToast],
  );

  const value = useMemo<DemoStore>(
    () => ({
      currentUserId: CURRENT_USER_ID,
      jobs,
      posts,
      comments,
      likesByPost,
      applications,
      messages,
      toasts,
      pushToast,
      dismissToast,
      toggleLike,
      addComment,
      addPost,
      applyToJob,
      addJob,
      sendMessage,
      hasApplied,
    }),
    [
      jobs,
      posts,
      comments,
      likesByPost,
      applications,
      messages,
      toasts,
      pushToast,
      dismissToast,
      toggleLike,
      addComment,
      addPost,
      applyToJob,
      addJob,
      sendMessage,
      hasApplied,
    ],
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used within DemoProvider");
  return ctx;
}
