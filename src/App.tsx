import { useState } from "react";
import { FamilyMap } from "./components/FamilyMap";
import { TreeView } from "./components/TreeView";
import "./styles.css";

// State-based navigation: the family map, or one family's radial tree.
type View = { kind: "families" } | { kind: "tree"; familyId: string };

export function App() {
  const [view, setView] = useState<View>({ kind: "families" });

  return (
    <div className="parchment">
      {view.kind === "families" ? (
        <FamilyMap onOpen={(familyId) => setView({ kind: "tree", familyId })} />
      ) : (
        <TreeView familyId={view.familyId} onBack={() => setView({ kind: "families" })} />
      )}
    </div>
  );
}
