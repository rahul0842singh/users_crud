## Setup Instructions

### 1) Install dependencies
```bash
npm install
```

### 2) Start Mock API (JSON-server)
```
npm run api
```


### Mock API runs at:

```
http://localhost:3001/users
```

### 3) Start Frontend
```
npm run dev
```


### App runs at:

```
http://localhost:5173
```

### 4) Environment variable (optional but recommended)

Create a .env file in the project root:

```
VITE_API_BASE_URL=http://localhost:3001
```


For production, set VITE_API_BASE_URL to your deployed mock API URL





## How to Add New Fields to the Form (Extensibility)

The app is **config-driven**. Form inputs, validation, and table columns are generated from a single field configuration.

### Step 1: Add a field in `USER_FIELDS`

**File:**  
`src/features/users/userSchema.ts`

**Example: Add Address**
```ts
{
  name: "address",
  label: "Address",
  type: "text",
  required: false,
  minLength: 5,
  maxLength: 120
}
```
Example: Add Date of Birth


### Step 2: Done ✅

No other UI changes are required:
- Form renders the new field automatically
- Validation updates automatically
- Table shows the new column automatically
- Create/Edit requests include the new field automatically

> **Backend note:** JSON-server accepts new keys automatically. For a real backend, the API/database must also support the new field.

---

## Assumptions / Design Decisions

- **Config-driven architecture:** `USER_FIELDS` is the single source of truth for field rendering + validation + table columns.
- **Validation:** Implemented using **Zod** + **React Hook Form** for clean, scalable rules.
- **Mock API:** Uses **JSON-server** when a real API is not provided.
- **Updates:** Edit mode sends only changed fields (patch-style update) to reduce unnecessary payload.
- **UI/UX:** Material UI used for a clean, professional, responsive interface with clear loading/error states.

