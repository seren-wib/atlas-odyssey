import { useEffect, useState } from "react";
import type { FamiliesResponse } from "../../shared/types";
import { errorMessage, getFamilies } from "../api";
import { Compass } from "./Compass";

// Irregular outlines so each family card reads as an island on the map.
const ISLAND_SHAPES = [
  "46% 54% 42% 58% / 52% 44% 56% 48%",
  "58% 42% 55% 45% / 44% 58% 42% 56%",
  "40% 60% 48% 52% / 58% 46% 54% 42%",
  "54% 46% 60% 40% / 48% 54% 46% 52%",
  "50% 50% 38% 62% / 56% 42% 58% 44%",
];

export function FamilyMap({ onOpen }: { onOpen: (familyId: string) => void }) {
  const [families, setFamilies] = useState<FamiliesResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    getFamilies()
      .then((data) => !cancelled && setFamilies(data))
      .catch((err) => !cancelled && setError(errorMessage(err)));
    return () => {
      cancelled = true;
    };
  }, []);

  const roleTotal = families?.reduce((sum, f) => sum + f.roles.length, 0) ?? 0;
  const itemTotal = families?.reduce((sum, f) => sum + f.totalItems, 0) ?? 0;

  return (
    <main className="screen family-screen">
      <header className="map-header">
        <h1 className="display">atlas-odyssey</h1>
        <div className="subtitle">학습 지도</div>
        {families && (
          <div className="meta">
            job family {families.length} · 직업 {roleTotal} · 항목 {itemTotal.toLocaleString()}
          </div>
        )}
      </header>
      <Compass className="compass compass-corner" />

      {error && <p className="error">목록을 불러오지 못했어요: {error}</p>}
      {!families && !error && <p className="loading">지도를 펼치는 중…</p>}

      {families && (
        <ul className="islands">
          {families.map((family, i) => {
            const pct = family.totalItems ? family.evidencedItems / family.totalItems : 0;
            return (
              <li key={family.id}>
                <button
                  type="button"
                  className="island"
                  style={{ borderRadius: ISLAND_SHAPES[i % ISLAND_SHAPES.length] }}
                  onClick={() => onOpen(family.id)}
                >
                  <span className="island-name">{family.name}</span>
                  <span className="island-count">
                    직업 {family.roles.length} · 근거 {family.evidencedItems}/{family.totalItems}
                  </span>
                  <span className="island-bar" aria-hidden="true">
                    <span style={{ width: `${Math.round(pct * 100)}%` }} />
                  </span>
                  <span className="island-roles">{family.roles.map((r) => r.title).join(" · ")}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
