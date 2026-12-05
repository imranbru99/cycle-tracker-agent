import Link from "next/link";
import { isoDate } from "@/lib/cycle";
import { formatDay } from "@/lib/format";

export type StartRow = {
  id: string;
  startedOn: Date;
  note: string;
  user: { name: string; email: string };
};

export function StartTable({
  rows,
  hrefBase,
  showPerson,
}: {
  rows: StartRow[];
  hrefBase: string;
  showPerson: boolean;
}) {
  if (!rows.length) return <p className="muted">No start dates match this view.</p>;
  return (
    <table className="margin-table">
      <thead>
        <tr>
          <th>Start date</th>
          {showPerson ? <th>Person</th> : null}
          <th>Note</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id}>
            <td>
              <Link href={`${hrefBase}/${row.id}`}>{formatDay(row.startedOn)}</Link>
              <div className="muted">{isoDate(row.startedOn)}</div>
            </td>
            {showPerson ? (
              <td>
                {row.user.name}
                <div className="muted">{row.user.email}</div>
              </td>
            ) : null}
            <td>{row.note || <span className="muted">No note</span>}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
