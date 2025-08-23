"use server";
import React from "react";
import Image from "next/image";
import dbConnect, { collectionNamesObj } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";

export default async function ProductDetails({ params }) {
  const p = await params;
  const res = await fetch(
    `https://next-mobile-h7e7bf2jk-rayhanronys-projects.vercel.app/api/product/${p.id}`
  );
  const product = await res.json();
  return (
    <div className="p-6 max-w-3xl mx-auto bg-white rounded-xl shadow-lg">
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
