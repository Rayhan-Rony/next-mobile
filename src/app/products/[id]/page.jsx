"use server";
import React from "react";
import Image from "next/image";
import dbConnect, { collectionNamesObj } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";

export default async function ProductDetails({ params }) {
  const p = await params;
  // console.log(p);
  // response of p in my console
  // Server  {id: '68a73a7e6759240774912a7e'}
  // const res = await fetch(`http://localhost:3000/api/product/${p.id}`);
  const product = await dbConnect(
    collectionNamesObj.productsCollection
  ).findOne({
    _id: new ObjectId(p.id),
  });
  console.log(product);
  // console.log(res);
  // const products = await res.json();
  console.log(product);
  return (
    <div className="p-6 max-w-3xl mx-auto bg-white rounded-xl shadow-lg min-h-screen">
      <div className="w-full h-72 relative">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain rounded-lg"
        />
      </div>

      <h1 className="text-2xl font-bold mt-4">{product.name}</h1>
      <p className="text-red-600 font-semibold">Price: {product.price}</p>
      <p className="text-gray-500">Regular Price: {product.regularPrice}</p>
      <p>Status: {product.status}</p>
      <p>Brand: {product.brand}</p>
      <p>Product Code: {product.productCode}</p>

      <h3 className="font-semibold mt-4">Key Features:</h3>
      <ul className="list-disc list-inside text-gray-700">
        <li>{product.keyFeatures.display}</li>
        <li>{product.keyFeatures.processor}</li>
        <li>{product.keyFeatures.camera}</li>
        <li>{product.keyFeatures.features}</li>
      </ul>

      {product.color && (
        <p className="mt-2">
          <strong>Colors:</strong> {product.color?.join(", ")}
        </p>
      )}
    </div>
  );
}
