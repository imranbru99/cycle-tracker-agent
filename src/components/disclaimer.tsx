import { DISCLAIMER } from "@/lib/copy";

export function Disclaimer({ compact = false }: { compact?: boolean }) {
  return (
    <aside className="disclaimer" role="note">
      <strong>{compact ? "An estimate, not a diagnosis." : "Not a diagnosis and not fertility advice."}</strong>
      {compact ? null : <p>{DISCLAIMER}</p>}
    </aside>
  );
}
