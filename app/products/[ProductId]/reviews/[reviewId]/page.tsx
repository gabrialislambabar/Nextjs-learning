import { redirect } from "next/navigation";

export default async function ReviewRedirectPage({
  params,
}: {
  params: Promise<{ ProductId: string; reviewId: string }>;
}) {
  const { ProductId } = await params;
  redirect(`/product/${ProductId}`);
}
