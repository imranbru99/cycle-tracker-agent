import { CycleDetail } from "@/components/cycle-detail";

export const metadata = { title: "Cycle stat" };

export default async function CyclePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CycleDetail id={id} surface="desk" />;
}
