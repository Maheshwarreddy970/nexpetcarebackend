import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { TenantWebsite, websiteMetadata } from "@/components/tenant-website";

type Props = { params: Promise<{ host: string; pages?: string[] }> };
async function verifiedParams(params: Props["params"]) {
  const data = await params;
  if ((await headers()).get("x-nexpetcare-rewrite") !== data.host) notFound();
  return data;
}
export async function generateMetadata({ params }: Props) {
  return websiteMetadata(await verifiedParams(params));
}
export default async function HostedWebsite({ params }: Props) {
  return <TenantWebsite {...(await verifiedParams(params))} />;
}
