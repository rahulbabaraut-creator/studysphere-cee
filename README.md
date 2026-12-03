# StudySphere CEE

A personal Nepal CEE study workspace: syllabus checklist, per-chapter notes, topic recall practice and progress tracking for Biology, Chemistry, Physics and Mental Ability.

## Features
- Syllabus checklist and progress by subject and chapter
- Notes for every chapter, searchable on the My notes page
- Recall practice with a "Review later" list that shows up under Progress
- Remembers the chapter you were last on
- Backup and restore of progress and notes from Settings (data lives in this browser only)

## Run locally
```bash
npm install
npm run dev
```

## Deploy on Render (static site)
- Build command: `npm install && npm run build`
- Publish directory: `dist`


## Privacy and security notes
- StudySphere stores notes, progress, preferences and AI chat history in the visitor's browser storage. There is no account-based sync in this version.
- AI chat prompts and the selected subject/chapter/topic are sent to the StudySphere API and then to Groq for a reply. The API does not write chat content to an application database. The AI and hosting providers may process request data under their own policies; do not send passwords or sensitive personal information.
- The AI endpoint uses request-size limits, per-IP and global in-memory rate limits, concurrency limits, origin checks, and upstream timeouts. These in-memory limits reset when the service restarts and are per running instance; they are not a substitute for account authentication or an edge-level abuse-control service.
- Keep `GROQ_API_KEY` only in the backend Render environment. Never add it to frontend code or Vite environment variables prefixed with `VITE_`.
- GitHub Actions runs a production build, backend/service-worker syntax checks, and `npm audit --audit-level=high` on pushes and scheduled runs.
