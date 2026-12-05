import Link from "next/link";
import { isoDate } from "@/lib/cycle";
import { formatDay } from "@/lib/format";

export type StatRow = {
  id: string;
  earlierOn: Date;
  laterOn: Date;
  lengthDays: number;
  estimate: boolean;
  sampleSize: number;
  user: { name: string };
};

export function CycleTable({
  rows,
  hrefBase,
  showPerson,
}: {
  rows: StatRow[];
  hrefBase: string;
  showPerson: boolean;
}) {
  if (!rows.length) return <p className="muted">No cycle stats have been filed for this view.</p>;
  return (
    <table className="margin-table">
      <thead>
        <tr>
          <th>Kind</th>
          <th>From</th>
          <th>To</th>
          <th>Days</th>
          {showPerson ? <th>Person</th> : null}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id}>
            <td>
              <Link href={`${hrefBase}/${row.id}`}>
                {row.estimate ? <span className="chip">Estimate</span> : <span className="chip chip-quiet">Measured</span>}
              </Link>
            </td>
            <td>{formatDay(row.earlierOn)}</td>
            <td>
              {formatDay(row.laterOn)}
              <div className="muted">{isoDate(row.laterOn)}</div>
            </td>
            <td>
              {row.lengthDays}
              {row.estimate ? <div className="muted">from {row.sampleSize} gap{row.sampleSize === 1 ? "" : "s"}</div> : null}
            </td>
            {showPerson ? <td>{row.user.name}</td> : null}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
