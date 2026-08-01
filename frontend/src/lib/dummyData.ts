import { BoardData } from "@/types/kanban";

export const INITIAL_BOARD_DATA: BoardData = {
  id: "board-main",
  title: "Kanban Project Manager",
  columns: [
    {
      id: "col-backlog",
      title: "Backlog",
      cards: [
        {
          id: "card-1",
          title: "Database Schema Migration",
          details: "Plan schema updates for upcoming v2 analytics pipeline.",
          createdAt: "2026-08-01",
        },
        {
          id: "card-2",
          title: "API Gateway Rate Limiting",
          details: "Evaluate token bucket algorithm for endpoint protection.",
          createdAt: "2026-08-01",
        },
      ],
    },
    {
      id: "col-todo",
      title: "To Do",
      cards: [
        {
          id: "card-3",
          title: "Authentication Token Refresh",
          details: "Implement silent refresh for JWT tokens on client side.",
          createdAt: "2026-08-01",
        },
        {
          id: "card-4",
          title: "Design System Tokens",
          details: "Align color variables and typography scale across components.",
          createdAt: "2026-08-01",
        },
      ],
    },
    {
      id: "col-inprogress",
      title: "In Progress",
      cards: [
        {
          id: "card-5",
          title: "Kanban Board Drag and Drop",
          details: "Integrate smooth drag and drop handler for column card movement.",
          createdAt: "2026-08-01",
        },
      ],
    },
    {
      id: "col-review",
      title: "Review",
      cards: [
        {
          id: "card-6",
          title: "UI Responsiveness Audit",
          details: "Verify card layout across desktop and tablet screen widths.",
          createdAt: "2026-08-01",
        },
      ],
    },
    {
      id: "col-done",
      title: "Done",
      cards: [
        {
          id: "card-7",
          title: "Initial Project Setup",
          details: "Scaffold NextJS app, TypeScript, and styling architecture.",
          createdAt: "2026-08-01",
        },
      ],
    },
  ],
};
