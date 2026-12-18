import { Metadata } from "next";

type Props = {
  params: Promise<{ ProductId: string }>;
}

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const id = (await params).ProductId;
  const title = await new Promise<string>((resolve) => {
    setTimeout(() => {
      resolve(`iphone ${id}`);
    }, 100);
  });
  return {
    title: `Product ${title}`,
  };
};

export default async function ProductDetails({
  params,
}: Props) {
  const { ProductId } = await params;

  return <h1>Details about product {ProductId}</h1>;
}

