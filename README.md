# React CRUD (Extensible) — Test Task

A React + TypeScript CRUD app with a **configuration-driven** user form and a mock API using **JSON Server**.

## Tech
- React (Vite) + TypeScript
- Material UI
- react-hook-form + zod (validation)
- axios (API client)
- json-server (mock backend)

---

## Quick Start (Local)

### 1) Install
```bash
npm i
```

### 2) Run UI + Mock API together
```bash
npm run start
```

- UI: http://localhost:5173
- API: https://mock-json-web-server.onrender.com

---

## API Contract

This app expects:
- `GET    /users`
- `POST   /users`
- `PATCH  /users/:id`
- `DELETE /users/:id`

JSON Server provides this out of the box.

To switch to a real backend, set:
- `VITE_API_BASE_URL` in `.env` (see `.env.example`)

---

## How to Add New Fields (Extensibility)

Open:
- `src/features/users/userSchema.ts`

You will find a `USER_FIELDS` array. Each field has:
- `name` (key in the payload)
- `label`
- `type`
- `required`
- (optional) `pattern`, `minLength`, `maxLength`, `helperText`

### Example: Add Date of Birth
Add this entry inside `USER_FIELDS`:

```ts
{
  name: 'dateOfBirth',
  label: 'Date of Birth',
  type: 'date',
  required: false,
}
```

That’s it:
- The form UI will automatically render the new field.
- Validation schema will be generated automatically.
- Table list will show it too (as a column).

---

## Design Decisions / Assumptions

- Used `PATCH` for updates to avoid sending unchanged fields.
- Form and validation are generated from the same config to keep changes minimal.
- Simple snackbars are used for success/error feedback.
- Loading states are shown for list + submit actions.

---

## Deployment Notes

For Vercel/Netlify, the UI can be deployed easily.

If you need the mock API in production, deploy JSON Server separately (e.g., Render/Fly.io) and point
`VITE_API_BASE_URL` to that hosted URL.

---

## Suggested Git Commits

- `chore: scaffold vite + ts`
- `feat: config-driven user form`
- `feat: crud api integration`
- `ui: add mui layout + snackbar`
- `docs: add setup + extensibility notes`
