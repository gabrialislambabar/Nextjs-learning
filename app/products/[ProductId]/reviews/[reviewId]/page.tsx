// import { redirect } from "next/navigation";

function getRandomInt(count: number) {
  return Math.floor(Math.random() * count);
}


export default async function ReviewRedirectPage({
  params,
}: {
  params: Promise<{ ProductId: string; reviewId: string }>;
}) {
  const random = getRandomInt(2);
  if(random === 1) {
    throw new Error("Error loading review")
  }
  const { ProductId } = await params;
  // redirect(`/product/${ProductId}`);
}
