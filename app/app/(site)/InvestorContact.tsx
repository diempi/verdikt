"use client";
import { useRef, useState } from "react";

const configured = process.env.NEXT_PUBLIC_INVESTOR_EMAIL?.trim() ?? "investors@verdiktprotocol.xyz";
const address = /^[a-z0-9._+-]+@verdiktprotocol\.xyz$/i.test(configured)
  ? configured : "";
const topics = ["Introductory call", "Investor materials", "Technical discussion"];

export default function InvestorContact() {
  const box = useRef<HTMLDialogElement>(null);
  const draft = useRef<HTMLTextAreaElement>(null);
  const [topic, setTopic] = useState(topics[0]);
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("");
  const subject = "Verdikt | " + topic;
  const body = "Hello Verdikt team,\n\n" + (note.trim() || [
    "Could we arrange a short call to discuss Verdikt and your plans for a pilot?",
    "Could you share your latest investor materials and planned milestones?",
    "Could we discuss how jury decisions and challenges affect prize withdrawals?"
  ][topics.indexOf(topic)]) + "\n\nThank you.";
  const link = "mailto:" + address + "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(body);
  async function copy() {
    try {
      await navigator.clipboard.writeText(body);
      setStatus("Draft copied.");
    } catch {
      draft.current?.select();
      setStatus("Select Copy on your device to copy the highlighted draft.");
    }
  }
  return <>
    <p>Interested in investing? Request an introduction, investor materials or a technical discussion.</p>
    <button className="btn primary" id="contact" onClick={()=>box.current?.showModal()}>
      Request a conversation ↗
    </button>
    {address && <p className="refs">Prefer direct email? <a href={"mailto:"+address}>{address}</a></p>}
    <dialog ref={box} aria-labelledby="enquiry-title" onClose={()=>setStatus("")}>
      <form method="dialog"><button className="dismiss" aria-label="Close">×</button></form>
      <div className="label">Verdikt / Investors</div>
      <h3 id="enquiry-title">Start a conversation</h3>
      <label>What would you like to discuss?
        <select value={topic} onChange={e=>{setTopic(e.target.value);setStatus("")}}>
          {topics.map(t=><option key={t}>{t}</option>)}
        </select>
      </label>
      <label>Personal message (optional)
        <textarea rows={3} maxLength={400} value={note} placeholder="Introduce yourself and tell us what you’d like to explore."
          onChange={e=>{setNote(e.target.value);setStatus("")}} />
      </label>
      <label>{subject}<textarea ref={draft} rows={5} readOnly value={body}/></label>
      {address ? <p>To <b>{address}</b>. Review and send in your email app.</p> :
        <p>Draft preview only. No recipient is configured. Nothing will be sent.</p>}
      <p>Drafted locally. <a style={{textDecoration:"underline"}} href="/privacy" target="_blank" rel="noopener">Privacy notice</a></p>
      <div className="choices">
        {address && <a className="btn primary" href={link}>Open email app ↗</a>}
        <button className={address?"btn":"btn primary"} onClick={copy}>Copy draft</button>
      </div>
      <p role="status">{status}</p>
    </dialog>
  </>;
}
