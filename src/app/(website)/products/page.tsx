import ProductsCatalog from "./ProductsCatalog"

const ProductsPage = async () => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL

  const res = await fetch(`${API_URL}/products`, {
    cache: "no-store",
  })

  if (!res.ok) {
    throw new Error("Failed to fetch products")
  }
  const products = await res.json()

  return <ProductsCatalog products={products} />
}

export default ProductsPage
