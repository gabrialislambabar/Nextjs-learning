import Link from "next/link";

export default function ProductList() {
  const productId = 100;
  // The word replace overwrites the navigation routes and leadsdirectly leads to homepage

  return (
    <>
      <Link href="/">Home</Link>
      <h1>This is my product list brush</h1>
      <h1>
        <Link href="/product/1">Product 1</Link>
      </h1>
      <h1>
        <Link href="/product/2" replace>
          Product 2
        </Link>
      </h1>
      <h1>
        <Link href={`/product/${productId}`}>Product {productId}</Link>
      </h1>
    </>
  );
}
