export default async function ProductsPage() {
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return (
    <div>
      <h1>Products</h1>
      <p>This is the products page.</p>
    </div>
  );
}
