import { useState, useMemo } from "react";
import { SpecialtyPill } from "./SpecialtyPill";

export default function SpecialtyList({
  items,
  onSelect,
  maxVisible = 6,
}: {
  items: string[];
  onSelect: (s: string) => void;
  maxVisible?: number;
}) {
  const [expanded, setExpanded] = useState(false);

  const sorted = useMemo(() => [...items].sort(), [items]);
  const visible = expanded ? sorted : sorted.slice(0, maxVisible);
  const remaining = Math.max(sorted.length - maxVisible, 0);

  return (
    <div>
      <div className="flex flex-wrap gap-1.5 items-center">
        {visible.map((specialty, i) => (
          <SpecialtyPill
            key={`${specialty}-${i}`}
            specialty={specialty}
            onClick={onSelect}
          />
        ))}

        {!expanded && remaining > 0 && (
          <button
            type="button"
            className="inline-block px-3 py-1 mx-1 my-1 rounded-full capitalize cursor-pointer text-xs bg-teal-100 font-medium text-teal-700 hover:underline hover:bg-teal-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
            onClick={() => setExpanded(true)}
          >
            +{remaining} more
          </button>
        )}

        {expanded && sorted.length > maxVisible && (
          <button
            type="button"
            className="inline-block px-3 py-1 mx-1 my-1 rounded-full capitalize cursor-pointer text-xs bg-slate-200 font-medium text-slate-700 hover:underline hover:bg-slate-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
            onClick={() => setExpanded(false)}
          >
            Show less
          </button>
        )}
      </div>
    </div>
  );
}
