# SkillBridge — Frontend

A React (Vite) frontend for the `skillbridge-backend` Spring Boot API. Connects
clients who post jobs with students who apply to them.

## Running it

```bash
npm install
npm run dev
```

Opens on `http://localhost:5173`, which matches the CORS origins already
allowed in the backend's `CorsConfig`. Start the Spring Boot backend
separately on `http://localhost:8080` (the API base URL, hardcoded in
`src/api/client.js`) with Mongo running locally.

## Pages

- `/` — landing page
- `/register`, `/login` — auth
- `/client` — client dashboard: jobs you've posted
- `/client/post` — post a new job
- `/client/jobs/:jobId` — view applicants for one job
- `/student` — browse open jobs and apply
- `/profile` — edit your bio/skills (client or student)

## Notes on the backend as given

A few endpoints don't return quite enough to build a fully normal auth flow,
so the frontend works around them. Worth fixing backend-side if this goes
further:

- **`RegisterResponse` and `LoginResponse` don't include the user's id or
  role.** There's no way to know who's logged in beyond the token string.
  The frontend keeps a small local directory (`email -> {fullName, role}`)
  in `localStorage`, written at registration, and looks it up after login.
  If someone logs in from a browser that never saw their registration,
  they're asked to confirm their name/role once. **This is a workaround,
  not a real session** — anyone could claim any role from a fresh browser.
  For real auth, have `LoginResponse` return the user's id, role, and name
  (or better, a JWT the frontend can decode).
- **No user id is ever returned**, so `Profile.userId`,
  `Application.freelancerId`, and job ownership all use the account's
  **email** as the identifier instead of a database id. Consistent, but
  worth swapping for the real Mongo `_id` once `RegisterResponse` exposes
  it.
- **No `GET /api/jobs/{id}`.** The job detail page re-fetches the client's
  job list and finds the job by id client-side instead.
- **No "my applications" endpoint** for a freelancer. The student dashboard
  tracks which jobs *this browser* has applied to in `localStorage` so the
  button can say "Applied" — it can't know about applications made from
  another device.
- Passwords are sent and logged in plaintext in `UserController` — fine for
  local dev, not for anything real.

## Stack

Plain CSS (design tokens in `src/styles/index.css`), React Router, no UI
kit — kept deliberately dependency-light so it's easy to read and extend.
