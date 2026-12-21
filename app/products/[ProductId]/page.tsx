import { redirect } from "next/navigation";

export default async function ProductsRedirectPage({
  params,
}: {
  params: Promise<{ ProductId: string }>;
}) {
  const { ProductId } = await params;
  redirect(`/product/${ProductId}`);
}
