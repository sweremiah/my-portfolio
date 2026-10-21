# Firebase setup for Jeremiah's portfolio

Prepared October 19, 2026. Application source files and dependencies have not been changed. Only this guide and blank environment files were added. All code below is for you to apply later.

## 1. Architecture and cost

Use a new Firebase project on the **Spark (no-cost) plan**, a **Cloud Firestore Standard edition** `(default)` database, and Firebase Authentication with Google sign-in. This guide targets Standard edition, not Enterprise or MongoDB compatibility. No Firebase Admin SDK, service account, Cloud Functions, Firebase App Hosting, or paid storage is needed. Keep your existing Next.js hosting; its own plan and limits are separate.

Firestore stores content. Auth proves who is signed in. Firestore Security Rules decide what that person can read or change. A hidden button only helps you open the editor; anyone could discover its URL. The UID check in the published rules is the actual write protection.

The free Firestore quota is one database per project, 1 GiB stored data, 50,000 document reads/day, 20,000 writes/day, 20,000 deletes/day, and 10 GiB outbound transfer/month. Daily quotas reset around midnight Pacific time. Stay on Spark without attaching billing to avoid automatic usage charges; exceeding a quota can make operations unavailable. These are limits, not unlimited free hosting. Google sign-in is listed as a no-cost authentication option. Avoid SMS authentication for this design.

Keep images and your PDF in the existing `public/` directory and save only their paths in content. This editor does not upload files. Paid backups, TTL, and Cloud Storage are outside this setup.

Sources: [Firestore quotas](https://firebase.google.com/docs/firestore/quotas), [Firebase pricing](https://firebase.google.com/pricing), [Spark and Blaze plans](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans).

## 2. Create the cloud resources manually

1. Open [Firebase Console](https://console.firebase.google.com/), add a project, and keep Spark. Analytics is optional and unnecessary here.
2. Project settings > General > Your apps > Web (`</>`): register your portfolio. Hosting setup is unnecessary. Copy `apiKey`, `authDomain`, `projectId`, and `appId` from its configuration into the matching variables in `.env.local` at the repository root.
3. Build > Firestore Database > Create database: select **Standard edition**, `(default)`, and **production mode**. Start with locked rules. Choose a location close to your audience; Singapore (`asia-southeast1`) is a reasonable option for Manila if offered. Confirm the location carefully before creation.
4. Build > Authentication > Get started > Sign-in method: enable **Google**, choose your support email, and save.
5. Authentication > Settings > Authorized domains: add `localhost`, your production hostname, and any preview hostname you actually use. Enter hostnames without protocol, port, or path. Newer Firebase projects do not automatically include localhost.
6. Apply the example code in the later sections and install Firebase when you are ready. You can sign in while Firestore is still locked. The login screen shows your UID before granting editor access.
7. Sign in with your own Google account. Copy its UID from the screen or Authentication > Users into `NEXT_PUBLIC_FIREBASE_ADMIN_UID` and the `isOwner()` rules function below. Restart Next.js after changing `.env.local`.
8. Paste the rules into Firestore > Rules and publish. The bootstrap sign-in never needs temporary open database rules.

Firebase web configuration is intentionally public. `NEXT_PUBLIC_` variables are included in browser code; `.env.local` does not make them secret. Restrict the key to the Firebase APIs it needs; do not reuse it for unrelated Google APIs. Never put service-account private keys or passwords into `NEXT_PUBLIC_` variables. [Firebase API key guidance](https://firebase.google.com/docs/projects/api-keys).

The existing `.gitignore` already excludes `.env*.local`. `.env.example` is safe to commit while blank. Put the same values in your hosting provider's environment settings and rebuild/redeploy; production cannot read your local file. `storageBucket` and `messagingSenderId` are unnecessary for this Firestore/Auth-only example.

## 3. The content model

Your current source is `data/portfolio.ts`, with additional content in `data/currentWork.ts`, `data/companyStories.ts`, and `data/blogs.ts`. Nothing has been migrated automatically.

Use these top-level Firestore collections: `projects`, `experience`, `awards`, `education`, `profile`, `currentWork`, `blogs`, and `companyStories`. Store the profile as document `main`. Use stable lowercase slugs as all other document IDs. Preserve your current IDs when migrating content.

Each document has exactly six fields:

```text
published: boolean
sortOrder: integer (0–100000)
payload: string containing one JSON object (maximum 50000 characters)
createdAt: Firestore timestamp
updatedAt: Firestore timestamp
ownerId: your Firebase UID
```

The JSON payload contains the existing project's or experience's fields. This deliberately uses a JSON editor so one small, complete editor can handle your different content shapes. Tradeoff: Firestore cannot filter or index individual fields inside the JSON string. Query publication status, then parse and sort the small portfolio collection in the browser. A larger CMS should use native typed fields, collection-specific validation, and dedicated forms instead.

`published: false` means a private draft. `published: true` means its entire payload is public. Your current `isPrivate` project flag describes the project; it is NOT a Firestore access control. A published document must never include confidential client data, passwords, or private project details.

## 4. Install later

Run in this repository when you choose to implement the guide:

```powershell
npm install firebase
```

No dependency was installed as part of preparing this guide. The following file paths are relative to your repository root. Create the files yourself; the snippets have not been inserted into your app.

### `lib/firebase-client.ts`

Initialization is lazy so importing a Client Component during a Next.js build does not initialize browser Auth. Call this function from effects and event handlers.

```ts
import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

export function firebaseClient() {
  if (typeof window === "undefined") {
    throw new Error("Firebase browser client must run in the browser.");
  }
  const config = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  };
  if (Object.values(config).some((value) => !value)) {
    throw new Error("Fill in the four Firebase web settings in .env.local.");
  }
  const app = getApps().length ? getApp() : initializeApp(config);
  return { auth: getAuth(app), db: getFirestore(app) };
}
```

### `lib/portfolio-store.ts`

All admin writes still pass through Firestore rules. The client UID variable does not authorize a request. Create fails if an ID already exists; update fails if it does not exist. No silent upserts or destructive automatic seeding.

```ts
import {
  collection, deleteDoc, doc, getDocs, limit, query,
  runTransaction, serverTimestamp, updateDoc, where,
} from "firebase/firestore";
import { firebaseClient } from "@/lib/firebase-client";

export const sections = [
  "projects", "experience", "awards", "education", "profile",
  "currentWork", "blogs", "companyStories",
] as const;
export type Section = (typeof sections)[number];
export type Entry = {
  id: string;
  payload: string;
  published: boolean;
  sortOrder: number;
};

export function parsePayload(text: string): Record<string, unknown> {
  if (text.length > 50000) throw new Error("JSON exceeds 50000 characters.");
  const data: unknown = JSON.parse(text);
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Content must be one JSON object.");
  }
  return data as Record<string, unknown>;
}

function checked(section: Section, entry: Entry) {
  if (!sections.includes(section)) throw new Error("Unknown section.");
  if (!/^[a-z0-9][a-z0-9-]{0,79}$/.test(entry.id)) {
    throw new Error("Use a lowercase slug, maximum 80 characters.");
  }
  if (!Number.isInteger(entry.sortOrder) || entry.sortOrder < 0 || entry.sortOrder > 100000) {
    throw new Error("Order must be an integer from 0 to 100000.");
  }
  parsePayload(entry.payload);
  const { db, auth } = firebaseClient();
  if (!auth.currentUser) throw new Error("Sign in first.");
  return { ref: doc(db, section, entry.id), db, uid: auth.currentUser.uid };
}

export async function listEntries(section: Section, admin = false): Promise<Entry[]> {
  const { db } = firebaseClient();
  const source = collection(db, section);
  const q = admin
    ? query(source, limit(100))
    : query(source, where("published", "==", true), limit(100));
  const result = await getDocs(q);
  return result.docs.map((snapshot) => {
    const d = snapshot.data();
    return { id: snapshot.id, payload: d.payload, published: d.published, sortOrder: d.sortOrder };
  }).sort((a, b) => a.sortOrder - b.sortOrder || a.id.localeCompare(b.id));
}

export async function createEntry(section: Section, entry: Entry) {
  const { ref, db, uid } = checked(section, entry);
  await runTransaction(db, async (tx) => {
    if ((await tx.get(ref)).exists()) throw new Error("ID already exists. Use Update.");
    tx.set(ref, {
      payload: entry.payload, published: entry.published, sortOrder: entry.sortOrder,
      ownerId: uid, createdAt: serverTimestamp(), updatedAt: serverTimestamp(),
    });
  });
}

export async function updateEntry(section: Section, entry: Entry) {
  const { ref } = checked(section, entry);
  await updateDoc(ref, {
    payload: entry.payload, published: entry.published,
    sortOrder: entry.sortOrder, updatedAt: serverTimestamp(),
  });
}

export async function removeEntry(section: Section, entry: Entry) {
  const { ref } = checked(section, entry);
  await deleteDoc(ref);
}
```

Lists are capped at 100 documents per section to keep this example small. They are sorted after retrieval; if a section exceeds 100 documents, add ordered pagination before relying on this editor. The cap limits each request, not total traffic or daily reads. Public reads are one-time requests, not realtime listeners.

### `app/admin/page.tsx`

This provides Google login, logout, draft/public selection, list, create, edit, update, and confirmed deletion. Authentication state persists only in the current browser tab session. The UI uses native controls and can later be styled with your existing classes.

```tsx
"use client";

import { useEffect, useState } from "react";
import {
  browserSessionPersistence, GoogleAuthProvider, onAuthStateChanged,
  setPersistence, signInWithPopup, signOut, type User,
} from "firebase/auth";
import { firebaseClient } from "@/lib/firebase-client";
import {
  createEntry, listEntries, removeEntry, sections, updateEntry,
  type Entry, type Section,
} from "@/lib/portfolio-store";

const blank: Entry = { id: "", payload: "{\n\n}", published: false, sortOrder: 0 };

export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [section, setSection] = useState<Section>("projects");
  const [rows, setRows] = useState<Entry[]>([]);
  const [entry, setEntry] = useState<Entry>(blank);
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const owner = !!user && user.uid === process.env.NEXT_PUBLIC_FIREBASE_ADMIN_UID;

  useEffect(() => {
    try {
      return onAuthStateChanged(firebaseClient().auth, (next) => {
        setUser(next);
        setReady(true);
        setRows([]);
        setEntry(blank);
        setEditing(false);
      }, (error) => { setMessage(error.message); setReady(true); });
    } catch (error) {
      setMessage(error instanceof Error ? error.message : String(error));
      setReady(true);
    }
  }, []);

  useEffect(() => {
    let active = true;
    setRows([]);
    setEntry(blank);
    setEditing(false);
    if (owner) {
      listEntries(section, true).then(
        (data) => { if (active) setRows(data); },
        (error: unknown) => { if (active) setMessage(String(error)); },
      );
    }
    return () => { active = false; };
  }, [owner, section]);

  async function run(work: () => Promise<void>) {
    setBusy(true);
    setMessage("");
    try { await work(); }
    catch (error) { setMessage(error instanceof Error ? error.message : String(error)); }
    finally { setBusy(false); }
  }

  async function login() {
    const { auth } = firebaseClient();
    await setPersistence(auth, browserSessionPersistence);
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    await signInWithPopup(auth, provider);
  }

  async function save() {
    if (editing) await updateEntry(section, entry);
    else await createEntry(section, entry);
    setEntry(blank);
    setEditing(false);
    setRows(await listEntries(section, true));
    setMessage("Saved. Published content appears on the next public fetch/reload.");
  }

  return (
    <main style={{ maxWidth: 900, margin: "40px auto", padding: 24 }}>
      <h1>Portfolio editor</h1>
      <p role="status" aria-live="polite">{message}</p>
      {!ready ? <p>Checking sign-in…</p> : !user ? (
        <button disabled={busy} onClick={() => void run(login)}>Sign in with Google</button>
      ) : (
        <>
          <p>Signed in as {user.email}. UID: <code>{user.uid}</code></p>
          <button disabled={busy} onClick={() => void run(async () => {
            await signOut(firebaseClient().auth);
          })}>Sign out</button>
          {!owner ? (
            <p>Editor access is restricted. During setup, copy your UID into the environment and Rules.</p>
          ) : (
            <>
              <label>Section {" "}
                <select disabled={busy} value={section} onChange={(e) => setSection(e.target.value as Section)}>
                  {sections.map((name) => <option key={name}>{name}</option>)}
                </select>
              </label>
              <button disabled={busy} onClick={() => void run(async () => {
                setRows(await listEntries(section, true));
              })}>Refresh list</button>
              <ul>
                {rows.map((row) => (
                  <li key={row.id}>
                    {row.id} — {row.published ? "Public" : "Draft"}{" "}
                    <button disabled={busy} onClick={() => {
                      setEntry(row); setEditing(true);
                    }}>Edit</button>{" "}
                    <button disabled={busy} onClick={() => {
                      if (window.confirm(`Permanently delete ${section}/${row.id}?`)) {
                        void run(async () => {
                          await removeEntry(section, row);
                          setEntry(blank); setEditing(false);
                          setRows(await listEntries(section, true));
                          setMessage("Deleted.");
                        });
                      }
                    }}>Delete</button>
                  </li>
                ))}
              </ul>
              <form onSubmit={(event) => { event.preventDefault(); void run(save); }}>
                <fieldset disabled={busy}>
                  <legend>{editing ? "Edit entry" : "New entry"}</legend>
                  <p><label>Document ID {" "}
                    <input required maxLength={80} pattern="[a-z0-9][a-z0-9-]{0,79}"
                      disabled={editing} value={entry.id}
                      onChange={(e) => setEntry({ ...entry, id: e.target.value })} />
                  </label></p>
                  <p><label>Display order {" "}
                    <input type="number" min={0} max={100000} step={1} required
                      value={entry.sortOrder}
                      onChange={(e) => setEntry({ ...entry, sortOrder: Number(e.target.value) })} />
                  </label></p>
                  <p><label><input type="checkbox" checked={entry.published}
                    onChange={(e) => setEntry({ ...entry, published: e.target.checked })} />
                    Published — entire content is publicly readable
                  </label></p>
                  <p><label>Content JSON
                    <textarea required rows={22} maxLength={50000}
                      style={{ display: "block", width: "100%", fontFamily: "monospace" }}
                      value={entry.payload}
                      onChange={(e) => setEntry({ ...entry, payload: e.target.value })} />
                  </label></p>
                  <button type="submit">{busy ? "Working…" : editing ? "Update" : "Create"}</button>{" "}
                  <button type="button" onClick={() => { setEntry(blank); setEditing(false); }}>New / Cancel</button>
                </fieldset>
              </form>
            </>
          )}
        </>
      )}
    </main>
  );
}
```

Anyone can potentially sign in and appear in Authentication > Users, but only the exact owner UID can read drafts or write. Hiding login, omitting a sign-up button, or comparing emails in React does not enforce database authorization. Protect the Google account with multifactor authentication. There is no admin password to embed in source code.

### `components/AdminEntry.tsx`

This link is visually hidden until keyboard focus. Place `<AdminEntry />` inside the `<footer>` in `components/Footer.tsx` and add `import AdminEntry from "@/components/AdminEntry";` when implementing. It opens `/admin`; the sign-in button there launches Google Auth. You can also bookmark `/admin` and omit the link entirely.

```tsx
import Link from "next/link";

export default function AdminEntry() {
  return <Link href="/admin" className="sr-only focus:not-sr-only">Manage portfolio</Link>;
}
```

The classes use the Tailwind utilities already available in your project. This is a discoverable shortcut, not a security boundary.

## 5. Firestore Security Rules

Paste the following into Firebase Console > Firestore Database > Rules. Replace the literal `REPLACE_WITH_YOUR_AUTH_UID` with your actual owner UID before publishing. Firebase Rules cannot read your `.env.local`. Changing the frontend admin UID alone grants nobody database access.

These are prototype rules for this content-envelope model. They validate the envelope on both create and update, preserve owner and creation timestamp, bound payload size, and default-deny other paths. JSON field-level validation is intentionally not enforced inside the payload; only the trusted owner can write it. Review and verify these rules before broadly sharing the app. They have not been compiled against a connected Firebase project or exercised in the emulator during this documentation-only task.

```text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Model: {published: bool, sortOrder: int, payload: bounded JSON string,
    // ownerId: UID string, createdAt: timestamp, updatedAt: timestamp}.
    // Public visitors may read published portfolio entries; only owner writes.
    function isAuthenticated() { return request.auth != null; }
    function isOwner() {
      return isAuthenticated() && request.auth.uid == 'REPLACE_WITH_YOUR_AUTH_UID';
    }
    function allowedSection(section) {
      return section in ['projects', 'experience', 'awards', 'education',
        'profile', 'currentWork', 'blogs', 'companyStories'];
    }
    function validId(id) {
      return id.matches('^[a-z0-9][a-z0-9-]{0,79}$');
    }
    function isValidContent(d) {
      return d.keys().hasAll(['published', 'sortOrder', 'payload',
          'ownerId', 'createdAt', 'updatedAt'])
        && d.keys().hasOnly(['published', 'sortOrder', 'payload',
          'ownerId', 'createdAt', 'updatedAt'])
        && d.published is bool
        && d.sortOrder is int && d.sortOrder >= 0 && d.sortOrder <= 100000
        && d.payload is string && d.payload.size() > 1 && d.payload.size() <= 50000
        && d.ownerId is string && d.ownerId.size() > 0 && d.ownerId.size() <= 128
        && d.ownerId == request.auth.uid
        && d.createdAt is timestamp && d.updatedAt is timestamp;
    }
    function uidUnchanged() {
      return request.resource.data.ownerId == resource.data.ownerId;
    }
    match /{section}/{id} {
      allow get: if allowedSection(section)
        && (isOwner() || resource.data.published == true);
      allow list: if allowedSection(section)
        && request.query.limit != null && request.query.limit <= 100
        && (isOwner() || resource.data.published == true);
      allow create: if allowedSection(section) && validId(id) && isOwner()
        && isValidContent(request.resource.data)
        && request.resource.data.createdAt == request.time
        && request.resource.data.updatedAt == request.time;
      allow update: if allowedSection(section) && validId(id) && isOwner()
        && isValidContent(request.resource.data) && uidUnchanged()
        && request.resource.data.createdAt == resource.data.createdAt
        && request.resource.data.updatedAt == request.time;
      allow delete: if allowedSection(section) && isOwner();
    }
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

For a rules file later, save this as `firestore.rules` and use this optional `firebase.json` if no existing Firebase configuration needs merging:

```json
{
  "firestore": {
    "rules": "firestore.rules"
  }
}
```

You can publish directly from the Console without installing the CLI. If using the CLI instead, sign in and select your project explicitly before deployment. Never replace an existing firebase.json blindly.

```powershell
npx firebase-tools login
npx firebase-tools deploy --only firestore:rules --project YOUR_FIREBASE_PROJECT_ID
```

Rules are not filters. The public query must include `where("published", "==", true)` and a limit. An unrestricted collection read fails for visitors rather than returning only public documents. No composite index is needed for the single equality query used here; sorting happens locally.

## 6. Add, edit, update, and delete

### In your editor

1. Visit `http://localhost:3000/admin` after applying the code and running `npm run dev`.
2. Sign in. Complete the UID bootstrap and publish the rules first.
3. Select `projects`. Enter an ID such as `my-project`, order `0`, and paste the project JSON below. Leave Published unchecked for a draft. Click Create.
4. Click Edit beside the saved entry, change the JSON or publication status, and click Update. Existing IDs are locked so an edit does not accidentally create a duplicate.
5. Click Delete and confirm to permanently remove the document. Download/copy your JSON first if you need a manual backup.
6. Use the same process in `experience`, `awards`, or other listed sections. For profile, use ID `main`.

Project content JSON matching your existing `Project` shape:

```json
{
  "id": "my-project",
  "title": "My project",
  "company": "Personal Project",
  "period": "2026",
  "category": "Full Stack",
  "summary": "What the project does.",
  "contribution": "What I built.",
  "result": "The outcome.",
  "stack": ["Next.js", "TypeScript", "Firebase"],
  "isPrivate": false,
  "link": "https://example.com",
  "caseStudy": {
    "problem": "The problem.",
    "solution": "The solution.",
    "challenges": "The engineering challenges.",
    "impact": "The impact."
  }
}
```

Experience content JSON matching your existing shape:

```json
{
  "id": "my-company",
  "period": "2026 – Present",
  "role": "Systems Developer",
  "company": "My company",
  "type": "Full-time",
  "location": "Manila, Philippines",
  "bullets": ["Built a system.", "Improved a workflow."],
  "stack": ["Laravel", "Vue.js", "MySQL"]
}
```

Use actual JSON: quote property names and strings, omit comments, and omit trailing commas. Keep the ID inside your JSON consistent with the document ID. The public example below treats the Firestore ID as authoritative. Other section payloads can use the exact objects already in your data files. The generic editor checks JSON syntax and object shape, not each section's business schema.

### Directly in Firebase Console

Firestore Database > Data is another place to create a collection, add a document, edit fields, and delete a document. Authentication > Users manages sign-in accounts, not projects or experience content.

For this example model, the `payload` field must be a **string** containing JSON, not a Firestore map; `published` is a boolean, `sortOrder` is a number, `ownerId` is your UID, and both dates are timestamps. Prefer the editor so server timestamps and ownership are filled correctly. Console edits use your Google Cloud/Firebase IAM access and can bypass client Security Rules, so do not use successful Console edits as proof that client rules work.

Deleting content does not delete its Auth account. Deleting an Auth account does not delete Firestore content. If you delete and recreate your own account, update the owner UID in both rules and environment settings; existing documents also retain the old ownerId and need a deliberate Console migration.

## 7. Display published Firestore content

Auth plus CRUD alone does not change your existing portfolio. `components/LandingProjects.tsx`, `components/ProjectsSection.tsx`, and experience components still import local data until you explicitly integrate a Firestore reader.

The following complete standalone reader renders published projects and experience. Create it as `components/FirestorePortfolio.tsx`. Later import and render `<FirestorePortfolio />` wherever you want the database-driven content to appear. It is an alternative display component; it does not replace your existing designed sections automatically.

```tsx
"use client";

import { useEffect, useState } from "react";
import { listEntries, parsePayload } from "@/lib/portfolio-store";

type Item = {
  id: string;
  title: string;
  description: string;
  bullets: string[];
};

export default function FirestorePortfolio() {
  const [data, setData] = useState<{ projects: Item[]; experience: Item[] } | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      const [projects, experience] = await Promise.all([
        listEntries("projects"), listEntries("experience"),
      ]);
      function convert(rows: Awaited<ReturnType<typeof listEntries>>, kind: "projects" | "experience") {
        return rows.map((row): Item => {
          const p = parsePayload(row.payload);
          const text = (value: unknown) => typeof value === "string" ? value : "";
          return {
            id: row.id,
            title: text(kind === "projects" ? p.title : p.role) || row.id,
            description: kind === "projects" ? text(p.summary) : text(p.company),
            bullets: Array.isArray(p.bullets)
              ? p.bullets.filter((value): value is string => typeof value === "string") : [],
          };
        });
      }
      if (active) setData({
        projects: convert(projects, "projects"), experience: convert(experience, "experience"),
      });
    }
    void load().catch((cause: unknown) => {
      console.error(cause);
      if (active) setError("Portfolio content is temporarily unavailable.");
    });
    return () => { active = false; };
  }, []);

  if (error) return <p role="alert">{error}</p>;
  if (!data) return <p role="status">Loading portfolio…</p>;
  return <div>
    {(["projects", "experience"] as const).map((section) => <section key={section}>
      <h2>{section === "projects" ? "Projects" : "Experience"}</h2>
      {data[section].length === 0 && <p>No published entries yet.</p>}
      {data[section].map((item) => <article key={item.id}>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <ul>{item.bullets.map((bullet, i) => <li key={i}>{bullet}</li>)}</ul>
      </article>)}
    </section>)}
  </div>;
}
```

React renders these values as text. Do not switch to unsanitized HTML rendering for content. If you later render URLs from payloads, validate allowed protocols before putting them into links.

This browser reader loads after hydration, so it has different SEO and loading behavior from your current server-rendered portfolio. For production search visibility, plan a separate server-rendered/cached public-content integration; the existing SSR layout should not be replaced wholesale. Do not import this browser client into a Server Component to fetch during render. Updates appear after reloading/remounting this reader, not instantly in already-open pages.

Your project detail routes are individual files under `app/work/`. Creating a new Firestore project does not create a new Next.js route, sitemap entry, or navigation link. Existing route IDs and project IDs also need to be reconciled during migration. A future dynamic `app/work/[slug]/page.tsx` and database-backed sitemap are separate integration work; the standalone reader avoids generating broken detail links.

## 8. Migrate existing content without losing it

Start with one project and one experience entry. Copy each existing object from `data/portfolio.ts`, convert it to valid JSON, preserve its ID, and create it as a draft in the editor. Verify it, publish it, and test the public reader while signed out. Repeat for the other objects. Nothing in this guide deletes, replaces, or automatically uploads your local data.

Use display order 0, 10, 20, and so on so new entries fit between existing ones. Do not store binaries or base64 images in payloads. `public/images/...` files are referenced as `/images/...`, and files need a new website deployment when added there. Text saved to Firestore does not itself need a website deployment once readers are integrated.

## 9. Verification before launch

After applying the code and setting environment values:

```powershell
npm run typecheck
npm run build
npm run dev
```

Use Firebase Rules Playground or the Emulator Suite to verify the following before publishing to a broad audience. No real Firebase project was connected for this guide, so these are required checks to run, not claimed test results:

- Signed-out visitor: can read a published document; cannot get a draft, list unrestricted collections, or create/update/delete anything.
- A different Google account: can sign in but cannot read drafts or perform any write, even through direct SDK calls.
- Owner: can list with limit 100, create draft, publish/unpublish it, edit it, and delete it.
- Owner malformed writes: extra envelope fields, missing fields, incorrect types, negative/oversized sortOrder, oversized payload, forged dates, changed ownerId, or changed createdAt fail on create/update as applicable.
- Unknown collections and nested subcollections are denied. A published document is intentionally fully public; check payloads for confidential content.
- Public query without publication filter or without a limit fails; the supplied filtered, limited query succeeds.
- Refresh `/` and `/?tab=resume` and verify your original pages continue to work after whatever integration you choose.

Design review: owner authority comes from a literal UID in rules, so editable profile data cannot grant admin access. Owner/timestamp changes and schema pollution are rejected at the envelope level. There are no counters, cross-user private profiles, or nested collection permissions in this design. Internal JSON validity is checked in the editor, but a direct owner write could bypass that check; this is a documented prototype limitation.

If quota abuse becomes a concern, evaluate Firebase App Check after the basic flow works. App Check complements Auth and Rules; it does not guarantee a hard daily request limit. One-time reads reduce listener usage, but every visitor and remount can still consume reads. See [App Check](https://firebase.google.com/docs/app-check).

Troubleshooting:

- `auth/unauthorized-domain`: add the exact hostname under Authentication > Settings > Authorized domains.
- Popup blocked: allow popups and click the sign-in button directly. Try another browser if necessary.
- Missing Firebase settings: fill `.env.local` and restart Next.js. For production, set hosting variables and redeploy.
- Permission denied: confirm project ID, published rules, current UID, published status, query limit/filter, and that you used serverTimestamp for writes. Do not switch to open rules to fix it.
- Saved data absent from your existing homepage: it still reads `data/portfolio.ts`; integrate a database reader first.
- Newly created project has no detail page: Firestore documents do not generate the existing file-based routes.

Official references: [Google sign-in](https://firebase.google.com/docs/auth/web/google-signin), [authorized domains and localhost](https://firebase.google.com/docs/auth/faq-and-troubleshooting), [add/update data](https://firebase.google.com/docs/firestore/manage-data/add-data), [read data](https://firebase.google.com/docs/firestore/query-data/get-data), [rules and queries](https://firebase.google.com/docs/firestore/security/rules-query).
