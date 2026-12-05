import { Mp } from "./types";
import { ROSTER } from "./roster";
import { EXP } from "./experience";
import { CORR } from "./corruption";
import { LLGS } from "./llgs";
import { NOTES } from "./notes";

export function buildMps(): Mp[] {
  return ROSTER.map((r) => {
    const name = r[0];
    const vacant = r[7] === 1;
    const key = vacant ? r[4] + "|" + r[5] : name;
    return {
      name,
      party: r[1],
      seatType: r[2],
      region: r[3],
      province: r[4],
      electorate: r[5],
      corrStatus: r[6],
      vacant,
      key,
      experience: EXP[key] || EXP[name] || "Not confirmed in sources used for this build",
      corruption: CORR[key] || CORR[name] || [],
      note: NOTES[key] || NOTES[name] || "",
      llgs: LLGS[r[4] + "|" + r[5]] || "Not confirmed",
    };
  });
}

export function corrTone(status: string): "success" | "warning" | "danger" | "neutral" {
  const s = status.toLowerCase();
  if (s.includes("tribunal finding") || s.includes("convicted")) return "danger";
  if (s.includes("cleared")) return "success";
  if (s.includes("alleged") || s.includes("vacant") || s.includes("investigation") || s.includes("prior mp")) return "warning";
  return "neutral";
}

export function corrBucket(m: Mp): string {
  if (m.vacant && m.corruption.some((c) => c.status.toLowerCase().includes("tribunal"))) 
    return "Tribunal (prior / vacant)";
  if (m.vacant) return "Vacant (no sitting MP)";
  const s = (m.corrStatus + " " + m.corruption.map((c) => c.status).join(" ")).toLowerCase();
  if (s.includes("tribunal finding")) return "Leadership Tribunal finding";
  if (s.includes("cleared")) return "Cleared / dismissed";
  if (s.includes("alleged") || s.includes("investigation") || s.includes("under investigation") || s.includes("referred")) 
    return "Alleged / under investigation";
  if (s.includes("none on public")) return "None on public record";
  return "Other documented status";
}

export * from "./types";
