"use client";

import React from "react";
import Image from "next/image";

export default function Banner() {
  return (
    <section className="relative w-full min-h-screen bg-gray-800 rounded-lg overflow-hidden">
      {/* Background Image */}
      <Image
        src="/banner.webp" // replace with your banner image
        alt="Mobile Banner"
        fill
        className="object-cover object-center"
        priority
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center px-4">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
          Discover the Latest Smartphones
        </h1>
        <p className="text-white text-lg md:text-2xl mb-6">
          Find your perfect device with unbeatable prices.
        </p>
        <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition">
          Shop Now
        </button>
      </div>
    </section>
  );
}
