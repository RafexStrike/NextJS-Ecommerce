import Link from 'next/link';
import { getProducts } from '../lib/products';

export default async function Home() {
  const products = await getProducts();
  const featuredProducts = products.slice(0, 3); // Show top 3 products

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="hero rounded-lg bg-base-200">
        <div className="hero-content text-center py-16">
          <div className="max-w-md">
            <h1 className="text-5xl font-bold">Welcome to BengalTech</h1>
            <p className="py-6">
              Discover premium tech products for your everyday needs. From audio gear to computing accessories,
              we've got you covered.
            </p>
            <Link href="/products" className="btn btn-primary">
              Browse Products
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-8">Featured Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <div key={product.id} className="card bg-base-200 shadow-xl">
              <div className="card-body">
                <h3 className="card-title">{product.name}</h3>
                <p>{product.description}</p>
                <p className="text-xl font-semibold">${product.price}</p>
                <div className="card-actions justify-end">
                  <Link href={`/products/${product.id}`} className="btn btn-primary">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href="/products" className="btn btn-outline">
            View All Products
          </Link>
        </div>
      </section>
    </div>
  );
}
