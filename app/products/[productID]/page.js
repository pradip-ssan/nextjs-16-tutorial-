export default async function productPage({ params }) {
  const { productID } = await params;
  return (
    <>
      <h1> product page</h1>
      <p> proctuct {productID}</p>
    </>
  );
}
