import { scenarios } from "@/data/scenarios";
import type { ScenarioResponse } from "@/types/action-copilot";

function normalize(text: string): string {
  return text.toLowerCase().trim();
}

function tokenize(text: string): string[] {
  return normalize(text)
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

export function matchScenarioByPrompt(prompt: string): ScenarioResponse {
  const q = normalize(prompt);
  if (!q) return scenarios[0];

  let best: ScenarioResponse = scenarios[0];
  let bestScore = -1;

  for (const scenario of scenarios) {
    let score = 0;
    if (q.includes(normalize(scenario.suggestedPrompt))) {
      score += 50;
    }
    for (const kw of scenario.keywords) {
      if (q.includes(normalize(kw))) {
        score += 8;
      }
    }
    const tokens = tokenize(prompt);
    for (const t of tokens) {
      if (t.length < 4) continue;
      for (const kw of scenario.keywords) {
        if (normalize(kw).includes(t) || t.includes(normalize(kw))) {
          score += 3;
        }
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = scenario;
    }
  }

  return best;
}

export function getScenarioById(id: string): ScenarioResponse | undefined {
  return scenarios.find((s) => s.id === id);
}
