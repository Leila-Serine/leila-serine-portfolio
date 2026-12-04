import { ArrowRight, Database, Filter, LayoutGrid, List, Workflow, UsersRound, BriefcaseBusiness, Layers3, Timer, ListChecks, Target, ScanLine, Braces } from "lucide-react";
import type { Project } from "@/data/projects";

const diagram = {
  screening: { label: "FRONTEND WORKFLOW", items: [["Dashboard", LayoutGrid], ["Records", List], ["Filters", Filter], ["Workflow", Workflow]] },
  offers: { label: "APPLICATION AREAS", items: [["Client / reseller", UsersRound], ["Catalogue & orders", Layers3], ["Commercial", BriefcaseBusiness]] },
  database: { label: "QUERY FLOW", items: [["Tables", Database], ["SQL queries", Filter], ["Results", ListChecks]] },
  wythin: { label: "PRODUCT STRUCTURE", items: [["Goals", Target], ["Tasks", ListChecks], ["Habits", Layers3], ["Focus", Timer]] },
  refactoring: { label: "REFACTORING WORKFLOW", items: [["Audit", ScanLine], ["Refactor", Braces], ["Review", ListChecks], ["Log", List]] },
} as const;

export function ProjectPlate({ visual }: { visual: Project["visual"] }) {
  const {label,items} = diagram[visual];
  return <figure className={`project-plate project-plate-${visual}`}>
    <figcaption className="terminal-label"><span className="status-tick"/>{label}</figcaption>
    <div className="plate-nodes">
      {items.map(([text,Icon],index) => <div key={text} className="plate-node">
        <Icon size={19}/><span>{text}</span>
        {index < items.length - 1 && <ArrowRight className="plate-arrow" size={13} aria-hidden="true"/>}
      </div>)}
    </div>
  </figure>;
}
