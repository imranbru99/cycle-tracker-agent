import { StartDetail } from "@/components/start-detail";

export const metadata = { title: "Start date" };

export default async function AdminStartPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { id } = await params;
  return <StartDetail id={id} surface="admin" searchParams={searchParams} />;
}
