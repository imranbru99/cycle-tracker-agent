import type { MeasuredGap } from "@/lib/types";
import { formatDay } from "@/lib/format";

export function LengthBars({ gaps }: { gaps: MeasuredGap[] }) {
  const max = Math.max(1, ...gaps.map((gap) => gap.lengthDays));
  if (!gaps.length) return <p className="muted">Two start dates are needed before a length can be drawn.</p>;
  return (
    <ul className="bars">
      {gaps.map((gap) => (
        <li key={`${gap.earlierOn.toISOString()}-${gap.laterOn.toISOString()}`}>
          <div className="bar-meta">
            <span>
              {formatDay(gap.earlierOn)} → {formatDay(gap.laterOn)}
            </span>
            <strong>{gap.lengthDays} days</strong>
          </div>
          <div className="track" aria-hidden="true">
            <div className="fill" style={{ width: `${Math.max(6, Math.round((gap.lengthDays / max) * 100))}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}
