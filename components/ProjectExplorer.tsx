"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, RotateCcw, Workflow } from "lucide-react";
import { countTagQr } from "@/lib/countTagQr";
import styles from "./ProjectExplorer.module.css";

type Stage = { label: string; detail: string; value: string };
const titles: Record<string, string> = {
  "count-tag-qr": "How a location becomes QR count tags",
  "inventory-count": "How counts stay local before submission",
  "sales-mobility-approval": "How departmental reviews reach Infor M3",
  "health-benefits": "How a benefit record moves through review",
  "manna-app": "How daily reading becomes visible progress",
  "bright-walk": "How surroundings become device feedback",
  keynergy: "How a key press reaches the desktop",
  "uniform-detection": "How a uniform check controls the gate",
  "mpl-data-automation": "How match statistics become a dataset",
};

function Status({ children }: { children: ReactNode }) {
  return <p className={styles.output} role="status">{children}</p>;
}

function Flow({ stages, selected, onSelect }: {
  stages: Stage[]; selected: number; onSelect: (index: number) => void;
}) {
  const id = useId();
  return <>
    <p className={styles.hint}>Select any stage to see what happens there.</p>
    <ol className={styles.flow} aria-label="System workflow">
      {stages.map((stage, index) => <li key={stage.label}>
        <button aria-pressed={selected === index} aria-controls={id} onClick={() => onSelect(index)}>
          <small>{String(index + 1).padStart(2, "0")}</small>
          <span>{stage.label}</span>
          {index < stages.length - 1 && <ArrowRight size={14} aria-hidden="true" />}
        </button>
      </li>)}
    </ol>
    <div id={id} className={styles.stage} aria-live="polite" aria-atomic="true">
      <small>Inside this stage</small>
      <h4>{stages[selected].label}</h4>
      <p>{stages[selected].detail}</p>
      <pre>{stages[selected].value}</pre>
    </div>
  </>;
}

function InventoryLinks() {
  return <nav className={styles.controls} aria-label="Related inventory projects">
    <a href="/work/count-tag-qr">Count Tag QR</a><span aria-hidden="true">/</span>
    <a href="/work/inventory-count">Inventory Count</a><span aria-hidden="true">/</span>
    <a href="/work/sales-mobility">Sales Mobility Approval</a>
  </nav>;
}

function TagQr({ value }: { value: string }) {
  const modules = countTagQr(value);
  const path = modules.flatMap((row, y) => row.map((dark, x) => dark ? `M${x + 4},${y + 4}h1v1h-1z` : "")).join("");
  return <svg className={styles.qr} viewBox="0 0 29 29" role="img" aria-label={`QR code containing ${value}`} shapeRendering="crispEdges">
    <rect width="29" height="29" fill="#fff" /><path d={path} fill="#000" />
  </svg>;
}

function CountTags() {
  const [branch, setBranch] = useState("1");
  const [location, setLocation] = useState("Display");
  const [amount, setAmount] = useState("1");
  const [sequences, setSequences] = useState<Record<string, number>>({});
  const [batch, setBatch] = useState<{ branch: string; location: string; year: number; tags: string[] } | null>(null);
  const [error, setError] = useState("");
  const id = useId();
  function apply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const count = Number(amount);
    if (!["1", "2", "3"].includes(branch) || !["Display", "Warehouse", "Floorstock"].includes(location) || !Number.isInteger(count) || count < 1 || count > 5) {
      setError("Choose a branch, an amount from 1 to 5, and a location."); return;
    }
    const year = new Date().getFullYear();
    const code = { Display: "D", Warehouse: "W", Floorstock: "F" }[location];
    const prefix = `B${branch}-${code}-${String(year).slice(-2)}`;
    const start = sequences[prefix] ?? 0;
    if (start + count > 9999) { setError("This sample sequence is full. Reset the example to start again."); return; }
    const tags = Array.from({ length: count }, (_, index) => `${prefix}-${String(start + index + 1).padStart(4, "0")}`);
    setBatch({ branch, location, year, tags });
    setSequences(previous => ({ ...previous, [prefix]: start + count }));
    setError("");
  }
  return <>
    <p>Choose a branch, amount, and location, then click Apply. Tags use branch-location-year-sequence (for example, B1-D-26-0001), with D for Display, W for Warehouse, and F for Floorstock. Each QR contains that exact ID; numbering continues per branch, location, and year while this example is open.</p>
    <form onSubmit={apply}>
      <div className={styles.fields}>
        <label className={styles.field} htmlFor={`${id}-branch`}>Branch<select id={`${id}-branch`} value={branch} onChange={e => setBranch(e.target.value)}>{[1, 2, 3].map(value => <option key={value} value={value}>Branch {value}</option>)}</select></label>
        <label className={styles.field} htmlFor={`${id}-amount`}>Amount<select id={`${id}-amount`} value={amount} onChange={e => setAmount(e.target.value)}>{[1, 2, 3, 4, 5].map(value => <option key={value} value={value}>{value}</option>)}</select></label>
        <label className={styles.field} htmlFor={`${id}-location`}>Location<select id={`${id}-location`} value={location} onChange={e => setLocation(e.target.value)}>{["Display", "Warehouse", "Floorstock"].map(value => <option key={value}>{value}</option>)}</select></label>
      </div>
      <div className={styles.controls}><button type="submit">Apply</button></div>
    </form>
    {error && <p role="alert">{error}</p>}
    <div role="status" className={styles.batchStatus}>{batch ? `${batch.tags.length} count ${batch.tags.length === 1 ? "tag" : "tags"} generated for Branch ${batch.branch}, ${batch.location}, ${batch.year}.` : "Your count tags will appear here after you click Apply."}</div>
    {batch && <div className={styles.tags}>{batch.tags.map(tag => <figure key={tag} className={styles.tag}><TagQr value={tag} /><figcaption><strong>{tag}</strong><span>Branch {batch.branch} / {batch.location}</span></figcaption></figure>)}</div>}
  </>;
}

function Inventory() {
  const [online, setOnline] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [selected, select] = useState(1);
  const [item, setItem] = useState("ITEM-001");
  const [tag, setTag] = useState("CT-DSP-001");
  const [branch, setBranch] = useState("BRANCH-001");
  const [quantity, setQuantity] = useState("12");
  const id = useId();
  const valid = Boolean(item.trim() && tag.trim() && branch.trim() && quantity.trim()) && Number.isFinite(Number(quantity)) && Number(quantity) >= 0;
  const record = `Item: ${item || "(missing)"}\nCount tag: ${tag || "(missing)"}\nBranch: ${branch || "(missing)"}\nQuantity: ${quantity || "(missing)"}`;
  const submitted = valid && online && confirmed;
  function edit(setter: (value: string) => void, value: string) { setter(value); setConfirmed(false); }
  return <>
    <p>Enter the counted quantity for an item and its QR tag. Explore how local storage, user confirmation, and connection status affect submission.</p>
    <div className={styles.fields}>
      <label className={styles.field} htmlFor={`${id}-item`}>Item number<input id={`${id}-item`} maxLength={40} value={item} onChange={e => edit(setItem, e.target.value)} /></label>
      <label className={styles.field} htmlFor={`${id}-tag`}>Count-tag QR reference<input id={`${id}-tag`} maxLength={40} value={tag} onChange={e => edit(setTag, e.target.value)} /></label>
      <label className={styles.field} htmlFor={`${id}-branch`}>Branch<input id={`${id}-branch`} maxLength={40} value={branch} onChange={e => edit(setBranch, e.target.value)} /></label>
      <label className={styles.field} htmlFor={`${id}-quantity`}>Counted quantity<input id={`${id}-quantity`} type="number" min="0" value={quantity} onChange={e => edit(setQuantity, e.target.value)} /></label>
    </div>
    <div className={styles.controls}><button aria-pressed={!online} onClick={() => setOnline(false)}>Offline</button><button aria-pressed={online} onClick={() => setOnline(true)}>Online</button><button disabled={!valid} aria-pressed={confirmed} onClick={() => setConfirmed(v => !v)}>{confirmed ? "Count confirmed" : "Confirm sample count"}</button></div>
    <Flow selected={selected} onSelect={select} stages={[
      { label: "Capture", detail: "The user supplies the item number, count-tag QR reference, branch, and quantity found during counting.", value: record },
      { label: "IndexedDB", detail: "The application temporarily retains the count in the browser's IndexedDB database, whether online or offline. IndexedDB stores structured records locally, serving a similar persistence purpose to local storage.", value: valid ? `Illustrative local record:\n${record}` : "Complete all references and enter a non-negative quantity." },
      { label: "Confirm & submit", detail: "The user confirms the count before submission. A confirmed offline record waits locally until a connection allows it to reach the approval system.", value: !valid ? "Sample record incomplete." : !confirmed ? "Awaiting user confirmation." : !online ? "Confirmed locally. Waiting for connectivity." : "Confirmed and online: sample can be submitted for departmental review." },
      { label: "Approval queue", detail: "Submitted counts go to Sales Mobility Approval. Local confirmation is separate from the departmental checks required before Infor M3 saving.", value: submitted ? `${item}: ${quantity}\nDestination: departmental approval queue\nInfor M3: not yet authorized` : "Waiting for a valid, confirmed count and connectivity." },
    ]} />
    <Status>{submitted ? "Ready for departmental approval; not yet saved in Infor M3." : confirmed && !online ? "Confirmed sample stays local while offline." : "Confirm the sample and switch the connection to explore the handoff."} This preview uses in-memory sample data; it does not write to IndexedDB or submit real counts.</Status>
    <InventoryLinks />
  </>;
}

function Approvals() {
  const [department, setDepartment] = useState("Department A");
  const [approved, setApproved] = useState<string[]>([]);
  const [selected, select] = useState(0);
  const departments = ["Department A", "Department B"];
  const done = approved.length === departments.length;
  return <>
    <p>Each department reviews its assigned counts and checks the quantities. Switch the sample department and its review state to see when the record becomes eligible for Infor M3.</p>
    <div className={styles.controls}>{departments.map(value => <button key={value} aria-pressed={department === value} onClick={() => setDepartment(value)}>{value}</button>)}</div>
    <div className={styles.stage}><small>{department} / sample assigned count</small><h4>ITEM-001 / Quantity 12</h4><p>Count tag CT-DSP-001 / Branch BRANCH-001</p><button aria-pressed={approved.includes(department)} onClick={() => setApproved(previous => previous.includes(department) ? previous.filter(d => d !== department) : [...previous, department])}>{approved.includes(department) ? "Approved - undo review" : "Mark department review approved"}</button></div>
    <div className={styles.reviewStates}>{departments.map(value => <span key={value}>{value}: <strong>{approved.includes(value) ? "Approved" : "Pending review"}</strong></span>)}</div>
    <Flow selected={selected} onSelect={select} stages={[
      { label: "Submitted counts", detail: "Inventory Count sends confirmed records to the system for departmental approval.", value: "ITEM-001 / CT-DSP-001\nBRANCH-001 / Counted quantity: 12" },
      { label: "Department queues", detail: "Counts appear in the approval queues of the departments tasked with reviewing them. Department labels and the two-review setup here are illustrative.", value: `${department}: assigned count ITEM-001\nTask: verify the counted quantity` },
      { label: "Quantity review", detail: "Each responsible department verifies the item quantity. Pending required reviews keep the record out of the final ERP handoff.", value: departments.map(value => `${value}: ${approved.includes(value) ? "approved" : "pending"}`).join("\n") },
      { label: "Infor M3", detail: "Once the required departmental approvals are complete, approved counts are pushed to Infor M3 for saving.", value: done ? "All sample reviews approved.\nEligible for saving: ITEM-001 / quantity 12" : "ERP handoff on hold: required departmental reviews are pending." },
    ]} />
    <Status>{done ? "All sample departmental reviews are complete. The count can now be sent to Infor M3." : "Only counts with the required approvals proceed to Infor M3."} No real approvals or ERP writes occur in this illustration.</Status>
    <InventoryLinks />
  </>;
}

function Benefits() {
  const [employee, setEmployee] = useState("DEMO-001");
  const [amount, setAmount] = useState("1250");
  const [selected, select] = useState(1);
  const id = useId();
  const valid = Boolean(employee.trim()) && Number(amount) > 0 && Number.isFinite(Number(amount));
  const reason = !employee.trim() ? "Employee ID is required." : "Benefit amount must be a positive number.";
  return <>
    <p>Edit the sample record. Validation and downstream routing update as you change its fields.</p>
    <div className={styles.fields}>
      <label className={styles.field} htmlFor={`${id}-employee`}>Employee ID<input id={`${id}-employee`} value={employee} maxLength={30} onChange={e => setEmployee(e.target.value)} /></label>
      <label className={styles.field} htmlFor={`${id}-amount`}>Benefit amount (PHP)<input id={`${id}-amount`} type="number" value={amount} onChange={e => setAmount(e.target.value)} /></label>
    </div>
    <Flow selected={selected} onSelect={select} stages={[
      { label: "Import", detail: "A spreadsheet row becomes a record with named fields.", value: `Employee: ${employee || "(missing)"}\nAmount: ${amount || "(missing)"}` },
      { label: "Validate", detail: "Required fields and amounts are checked before the record crosses department boundaries.", value: valid ? "Sample validation passed." : `Correction needed: ${reason}` },
      { label: "HR review", detail: "Valid records can reach HR for review. Invalid rows are returned for correction.", value: valid ? "Ready for HR review." : `Routing paused. ${reason}` },
      { label: "Accounting", detail: "After HR review, the record continues to Accounting for financial processing.", value: valid ? "Next destination after HR approval: Accounting." : "Waiting for a valid record and HR review." },
    ]} />
    <Status>{valid ? "This sample is ready for departmental review." : reason} These fields and validation rules are illustrative.</Status>
  </>;
}

function Reading() {
  const [read, setRead] = useState<number[]>([]);
  const [selected, select] = useState(0);
  return <>
    <p>Toggle sample chapters to see how reading activity becomes a simple progress overview.</p>
    <div className={styles.chapters}>{[1, 2, 3, 4, 5].map(chapter => <button key={chapter} aria-pressed={read.includes(chapter)} onClick={() => setRead(previous => previous.includes(chapter) ? previous.filter(c => c !== chapter) : [...previous, chapter])}>
      <small>John</small><strong>{chapter}</strong><span>{read.includes(chapter) ? "Read" : "Unread"}</span>
    </button>)}</div>
    <progress className={styles.progress} value={read.length} max={5} aria-label="Sample reading progress" />
    <Flow selected={selected} onSelect={select} stages={[
      { label: "Reading plan", detail: "A plan breaks reading into manageable chapters.", value: "Sample plan: John 1-5" },
      { label: "Mark read", detail: "Completed chapters become reading activity. Tap a chapter again to undo it.", value: read.length ? `Read: ${[...read].sort().map(c => `John ${c}`).join(", ")}` : "No sample chapters marked yet." },
      { label: "Progress", detail: "The overview reflects the chapters marked as read, helping readers pick up where they left off.", value: `${read.length} of 5 chapters\n${read.length * 20}% of this sample plan` },
    ]} />
    <Status>Manna supports an account-free reading experience with local persistence. This preview keeps its sample progress only while open.</Status>
  </>;
}

function Device() {
  const [distance, setDistance] = useState(75);
  const [light, setLight] = useState(false);
  const [alert, setAlert] = useState(false);
  const [selected, select] = useState(0);
  const id = useId();
  const near = distance < 40;
  return <>
    <p>Move the obstacle closer to the device and explore its independent visibility and emergency controls.</p>
    <div className={styles.sensor} data-near={near} role="img" aria-label={`Obstacle ${near ? "inside" : "outside"} the illustrative detection zone`}>
      <span className={styles.device}>Bright Walk</span><span className={styles.beam} /><span className={styles.obstacle} style={{ marginRight: `${distance / 4}%` }}>Obstacle</span>
    </div>
    <label className={styles.field} htmlFor={id}>Illustrative distance: {distance} / 100<input id={id} type="range" min="0" max="100" value={distance} onChange={e => setDistance(Number(e.target.value))} /></label>
    <div className={styles.controls}><button aria-pressed={light} onClick={() => setLight(v => !v)}>Flashlight: {light ? "on" : "off"}</button><button aria-pressed={alert} onClick={() => setAlert(v => !v)}>Emergency alert: {alert ? "on" : "off"}</button></div>
    <Flow selected={selected} onSelect={select} stages={[
      { label: "Sense", detail: "The sensor monitors the surroundings for nearby obstacles.", value: `Illustrative distance: ${distance}\n${near ? "Obstacle in detection zone" : "No nearby obstacle in this example"}` },
      { label: "Respond", detail: "An obstacle in range triggers feedback to help the user notice a nearby obstruction.", value: near ? "Obstacle feedback active (visual simulation)." : "Obstacle feedback inactive." },
      { label: "Visibility & alert", detail: "The flashlight helps visibility. The pull-activated emergency alert serves a separate purpose from obstacle detection.", value: `Flashlight: ${light ? "on" : "off"}\nEmergency alert: ${alert ? "active (visual only)" : "inactive"}` },
    ]} />
    <Status>{near ? "Obstacle detected in the sample zone." : "Obstacle outside the sample zone."} Distance and detection boundaries are illustrative, not calibrated hardware measurements.</Status>
  </>;
}

function Keys() {
  const [key, setKey] = useState("A");
  const [selected, select] = useState(0);
  return <>
    <p>Select a key to inspect the same event at each point between the input hardware and desktop display.</p>
    <div className={styles.controls}>{["A", "S", "D"].map(value => <button key={value} aria-pressed={key === value} onClick={() => setKey(value)}>{value}</button>)}</div>
    <Flow selected={selected} onSelect={select} stages={[
      { label: "Hardware", detail: "A physical key press creates an input event.", value: `Key pressed: ${key}` },
      { label: "Python", detail: "The Python pipeline receives the hardware input and prepares the event for transmission.", value: `{ "key": "${key}", "event": "press" }` },
      { label: "Firebase", detail: "Firebase connects the input pipeline with the desktop visualization.", value: `Sample event available: key ${key}` },
      { label: "Desktop", detail: "The C# desktop visualization displays the received key event.", value: `Displayed key: [ ${key} ]` },
    ]} />
    <Status>The selected key appears throughout the signal path. This view illustrates the architecture; it does not measure transmission latency.</Status>
  </>;
}

function Detection() {
  const [complete, setComplete] = useState(true);
  const [selected, select] = useState(1);
  return <>
    <p>Switch between predefined uniform scenarios to see how classification changes the gate response.</p>
    <div className={styles.controls}><button aria-pressed={complete} onClick={() => setComplete(true)}>Complete uniform</button><button aria-pressed={!complete} onClick={() => setComplete(false)}>Incomplete uniform</button></div>
    <div className={styles.detection}>
      <div className={styles.person}><svg viewBox="0 0 120 160" role="img" aria-label={complete ? "Illustrated complete uniform" : "Illustrated incomplete uniform"}>
        <circle cx="60" cy="23" r="17" fill="currentColor" />
        <path d="M35 48 L15 80 L30 90 L38 74 L38 106 L82 106 L82 74 L90 90 L105 80 L85 48 Z" fill={complete ? "var(--accent)" : "none"} stroke="currentColor" strokeWidth="3" />
        <path d="M40 110 L58 110 L58 153 L40 153 Z M62 110 L80 110 L80 153 L62 153 Z" fill="var(--accent)" stroke="currentColor" strokeWidth="3" />
      </svg><span>{complete ? "Complete" : "Incomplete"} uniform</span></div>
      <div className={styles.gate} data-open={complete}><span>Gate response</span><strong>{complete ? "OPEN" : "CLOSED"}</strong><div className={styles.gateArm} aria-hidden="true" /></div>
    </div>
    <Flow selected={selected} onSelect={select} stages={[
      { label: "Camera input", detail: "A camera supplies the image used for uniform detection.", value: `Predefined sample: ${complete ? "complete" : "incomplete"} uniform` },
      { label: "Classification", detail: "The YOLOv3 prototype classifies the uniform scenario and passes a result to the control logic.", value: complete ? "Sample classification: uniform complete" : "Sample classification: uniform incomplete" },
      { label: "Gate control", detail: "The Arduino-controlled gate responds to the classification result.", value: complete ? "Complete uniform -> open gate" : "Incomplete uniform -> keep gate closed" },
    ]} />
    <Status>This is a predefined classification example, not live camera inference or an accuracy claim.</Status>
  </>;
}

function Dataset() {
  const [alternate, setAlternate] = useState(false);
  const [selected, select] = useState(0);
  const team = alternate ? "Team B" : "Team A";
  const kills = alternate ? 12 : 18;
  const duration = alternate ? "18:05" : "21:30";
  const seconds = alternate ? 1085 : 1290;
  return <>
    <p>Choose a match sample and inspect how raw text becomes consistent, analysis-ready fields.</p>
    <div className={styles.controls}><button aria-pressed={!alternate} onClick={() => setAlternate(false)}>Sample match A</button><button aria-pressed={alternate} onClick={() => setAlternate(true)}>Sample match B</button></div>
    <Flow selected={selected} onSelect={select} stages={[
      { label: "Raw statistics", detail: "Match statistics arrive as text with extra spacing and mixed representations.", value: `team: "  ${team}  " | kills: "${kills}" | duration: "${duration}"` },
      { label: "Extract", detail: "Extraction identifies the named fields so they can be handled separately.", value: JSON.stringify({ team: `  ${team}  `, kills: String(kills), duration }, null, 2) },
      { label: "Normalize", detail: "Normalization trims names, converts counts to numbers, and turns match duration into seconds.", value: JSON.stringify({ team, kills, duration_seconds: seconds }, null, 2) },
      { label: "Dataset row", detail: "The consistent fields become a structured row suitable for spreadsheet analysis.", value: `team,kills,duration_seconds\n${team},${kills},${seconds}` },
    ]} />
    <Status>The sample schema illustrates extraction and normalization. No scraping or spreadsheet writes occur in this preview.</Status>
  </>;
}

function Illustration({ projectId }: { projectId: string }) {
  switch (projectId) {
    case "count-tag-qr": return <CountTags />;
    case "inventory-count": return <Inventory />;
    case "sales-mobility-approval": return <Approvals />;
    case "health-benefits": return <Benefits />;
    case "manna-app": return <Reading />;
    case "bright-walk": return <Device />;
    case "keynergy": return <Keys />;
    case "uniform-detection": return <Detection />;
    case "mpl-data-automation": return <Dataset />;
    default: return null;
  }
}

export default function ProjectExplorer({ projectId, compact = false }: { projectId: string; compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const [revision, setRevision] = useState(0);
  const title = titles[projectId];
  if (!title) return null;
  return <details className={styles.explorer} data-compact={compact} open={open} onToggle={event => setOpen(event.currentTarget.open)}>
    <summary><Workflow className={styles.previewIcon} size={28} strokeWidth={1.3} aria-hidden="true" /><span><small>Interactive walkthrough</small>{title}</span><span className={styles.toggle} aria-hidden="true">{open ? "−" : "+"}</span></summary>
    {open && <div className={styles.body}>
      <div className={styles.toolbar}><span>Explore the inputs, processing, and output</span><button onClick={() => setRevision(r => r + 1)}><RotateCcw size={13} aria-hidden="true" /> Reset example</button></div>
      <Illustration key={revision} projectId={projectId} />
    </div>}
  </details>;
}
