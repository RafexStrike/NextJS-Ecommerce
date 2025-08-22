import Link from 'next/link';
import { getProducts } from '../../lib/products';

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Our Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="card bg-base-200 shadow-xl">
            <div className="card-body">
              <h2 className="card-title">{product.name}</h2>
              <p>{product.description}</p>
              <p className="text-xl font-semibold">${product.price}</p>
              <div className="card-actions justify-end">
                <Link
                  href={`/products/${product.id}`}
                  className="btn btn-primary"
                >
                  Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
