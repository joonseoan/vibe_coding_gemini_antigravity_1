# Kanban Project Manager

A client-rendered Kanban board web application built with Next.js App Router, TypeScript, Tailwind CSS, and `@hello-pangea/dnd`.

## Features
- Single board with 5 fixed, renamable columns
- In-memory state pre-populated with dummy tasks
- Drag and drop cards between columns
- Add new tasks with title and details
- Delete existing tasks

## Running Locally

To start the development server:

```bash
cd frontend
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Testing

Run unit tests:
```bash
cd frontend
npm test
```

Run Playwright integration tests:
```bash
cd frontend
npm run test:e2e
```