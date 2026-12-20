import { connection } from "next/server";
import { TenantWebsite, websiteMetadata } from "@/components/tenant-website";

type Props = { params: Promise<{ tenant: string; pages?: string[] }> };

export async function generateMetadata({ params }: Props) {
  return websiteMetadata(await params);
}
export default async function PublicWebsite({ params }: Props) {
  await connection();
  return <TenantWebsite {...(await params)} />;
}
