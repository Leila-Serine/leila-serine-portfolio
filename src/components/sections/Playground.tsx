"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Database, Pause, Play, RotateCcw, Timer } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/data/projects";

const durations = [25,5];

export function Playground({ projects }: { projects: Pick<Project, "slug" | "title" | "technologies">[] }) {
  const [duration, setDuration] = useState(25);
  const [remaining, setRemaining] = useState(25 * 60);
  const [deadline, setDeadline] = useState<number | null>(null);
  const [technology, setTechnology] = useState("");
  const technologies = [...new Set(projects.flatMap((project) => project.technologies))].sort();
  const results = projects.filter((project) => !technology || project.technologies.includes(technology));

  useEffect(() => {
    if (!deadline) return;
    const timer = window.setInterval(() => {
      const next = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(next);
      if (!next) setDeadline(null);
    }, 200);
    return () => window.clearInterval(timer);
  }, [deadline]);

  function reset(minutes: number) {
    setDeadline(null);
    setDuration(minutes);
    setRemaining(minutes * 60);
  }

  function toggle() {
    if (deadline) {
      setRemaining(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
      setDeadline(null);
    } else {
      const seconds = remaining || duration * 60;
      setRemaining(seconds);
      setDeadline(Date.now() + seconds * 1000);
    }
  }

  const time = `${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}`;

  return <section className="site-width playground" id="playground" aria-labelledby="playground-heading">
    <header><p className="terminal-label section-tag"><span>03</span> / PLAYGROUND</p><h2 id="playground-heading">Try the ideas<span>.</span></h2></header>
    <div className="playground-grid">
      <article className="playground-timer">
        <p className="terminal-label"><Timer size={16}/> WYTHIN / FOCUS</p>
        <h3>Start a focus session</h3>
        <p>A preview of the timer interaction from Wythin.</p>
        <div className="timer-readout"><output aria-label="Time remaining" aria-live="off">{time}</output><span className="terminal-label">{deadline ? "RUNNING" : remaining === 0 ? "COMPLETE" : "READY"}</span></div>
        <div className="playground-controls">
          <button type="button" className="blue-button" onClick={toggle}>{deadline ? <><Pause size={15}/> Pause</> : <><Play size={15}/> Start</>}</button>
          <button type="button" className="tool-button" onClick={() => reset(duration)}><RotateCcw size={15}/> Reset</button>
          {durations.map((minutes) => <button key={minutes} className="tool-button" aria-pressed={minutes === duration} type="button" onClick={() => reset(minutes)}>{minutes} min</button>)}
        </div>
      </article>
      <article className="playground-query">
        <p className="terminal-label"><Database size={16}/> SQL / PROJECT INDEX</p>
        <h3>Filter the project index</h3>
        <p>Select a technology to see which projects used it.</p>
        <div className="query-control"><label htmlFor="technology-filter">Technology</label>
          <select id="technology-filter" value={technology} onChange={(event) => setTechnology(event.target.value)}>
            <option value="">All technologies</option>
            {technologies.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
        <pre className="query-code" aria-label="Equivalent SQL"><code>{technology ? "SELECT title FROM project_technologies\nWHERE technology = " : "SELECT title FROM projects"}{technology && <span>{`'${technology.replaceAll("'", "''")}'`}</span>};</code></pre>
        <ul className="query-results" aria-live="polite">
          {results.map(({slug,title}) => <li key={slug}><Link href={`/projects/${slug}/`}>{title}<ArrowUpRight size={13}/></Link></li>)}
        </ul>
      </article>
    </div>
  </section>;
}
