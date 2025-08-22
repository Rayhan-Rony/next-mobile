import Link from "next/link";
import Image from "next/image";
import dbConnect, { collectionNamesObj } from "@/lib/dbConnect";

export default async function AllProducts() {
  const products = await dbConnect(collectionNamesObj.productsCollection)
    .find({})
    .toArray();

  return (
    <div>
      <h1 className="text-3xl text-center my-16 font-bold">Products </h1>
      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product._id}
            className="border rounded-2xl p-4 shadow-md bg-white"
          >
            <div className="w-full h-48 relative">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain rounded-lg"
              />
            </div>
            <h2 className="text-lg font-bold mt-2">{product.name}</h2>
            <p className="text-red-600 font-semibold">Price: {product.price}</p>
            <p className="text-gray-500 line-through">
              Regular: {product.regularPrice}
            </p>

            <Link
              href={`/products/${product._id}`}
              className="mt-3 inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
