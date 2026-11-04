"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ClipboardList, HardDrive, RefreshCw, ShieldCheck, Database, Play, ArrowRight } from "lucide-react";

const steps = [
  { title: "Create count tags", tool: "Count Tag QR", icon: ClipboardList, detail: "Identify the distinct items in a display, warehouse, or floorstock location, then generate the corresponding QR count tags." },
  { title: "Branch capture", tool: "Vue.js", icon: ClipboardList, detail: "Inventory Count records the item number, QR count-tag reference, branch, and counted quantity." },
  { title: "Keep it local", tool: "IndexedDB", icon: HardDrive, detail: "Local storage supports inventory capture when connectivity is unreliable, so branch work can continue offline." },
  { title: "Synchronize", tool: "Laravel · REST APIs", icon: RefreshCw, detail: "After user confirmation, locally retained counts can be submitted to the departmental approval system when connectivity is available." },
  { title: "Review & approve", tool: "Approval workflow", icon: ShieldCheck, detail: "Sales Mobility Approval routes counts to the responsible departments, which verify quantities before the final ERP handoff." },
  { title: "Inventory update", tool: "Infor M3", icon: Database, detail: "Approved inventory data feeds inventory updates in Infor M3, with PDF and Excel exports supporting reporting." },
];

export default function ProjectArchitecture() {
  const [selected, setSelected] = useState(0);
  const [running, setRunning] = useState(false);
  const [status, setStatus] = useState("Select any step to explore the workflow.");
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const reduced = useReducedMotion();
  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);
  useEffect(() => { if (reduced && timer.current) { clearInterval(timer.current); setRunning(false); setStatus("Motion reduced. Explore each step using the buttons."); } }, [reduced]);
  function run() {
    if (running) return;
    setSelected(0);
    if (reduced) { setStatus("Simulated flow: count tags / capture / local storage / submission / approval / Infor M3. No real data is sent."); return; }
    setRunning(true);
    setStatus("Simulated inventory count started. No real data is sent.");
    let step = 0;
    timer.current = setInterval(() => {
      step += 1;
      if (step < steps.length) setSelected(step);
      else { if (timer.current) clearInterval(timer.current); timer.current = null; setRunning(false); setStatus("Simulation complete. The count has moved through all stages."); }
    }, 1000);
  }
  const active = steps[selected];
  return <section className="architecture-section" aria-labelledby="architecture-heading" id="architecture">
    <div className="section-heading"><div><h4 id="architecture-heading">From branch count to inventory update</h4></div><p>Count Tag QR, Inventory Count, and Sales Mobility Approval connect preparation, capture, departmental review, and Infor M3.</p></div>
    <div className="architecture-panel">
      <div className="panel-bar"><span><i/> branch inventory / connected workflow</span><span>Conceptual walkthrough</span></div>
      <div className="flow-nodes" aria-label="Inventory workflow stages">{steps.map((step, index) => <div className="flow-node-wrap" key={step.title}><button type="button" aria-pressed={selected === index} aria-controls="flow-explanation" disabled={running} onClick={() => setSelected(index)}><step.icon size={22} aria-hidden="true"/><span className="node-number">0{index + 1}</span><strong>{step.title}</strong><small>{step.tool}</small></button>{index < steps.length - 1 && <ArrowRight className="flow-arrow" size={18} aria-hidden="true"/>}</div>)}</div>
      <div className="flow-bottom"><div id="flow-explanation"><p className="eyebrow">0{selected + 1} / {active.title}</p><p>{active.detail}</p></div><button className="portfolio-button" onClick={run} disabled={running}><Play size={15} aria-hidden="true"/>{running ? "Running simulation…" : "Run demo"}</button></div>
      <p className="simulation-status" role="status">{status}</p>
    </div>
    <details className="flow-transcript"><summary>Read the complete flow</summary><ol>{steps.map(step => <li key={step.title}><strong>{step.title}:</strong> {step.detail}</li>)}</ol></details>
  </section>;
}

