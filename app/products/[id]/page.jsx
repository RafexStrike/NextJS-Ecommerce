import { getProductById } from '../../../lib/products';
import Link from 'next/link';

export default async function ProductPage({ params }) {
  const product = await getProductById(params.id);

  if (!product) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
        <Link href="/products" className="btn btn-primary">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="card bg-base-200 shadow-xl">
        <div className="card-body">
          <h1 className="card-title text-3xl mb-4">{product.name}</h1>
          <div className="space-y-4">
            <p className="text-xl font-semibold">${product.price}</p>
            <p className="text-lg">{product.description}</p>
            <div className="divider"></div>
            <h2 className="text-xl font-semibold">Details</h2>
            <p>{product.details}</p>
          </div>
          <div className="card-actions justify-end mt-6">
            <Link href="/products" className="btn btn-outline">
              Back to Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
