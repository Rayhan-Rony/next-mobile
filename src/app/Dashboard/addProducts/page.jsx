"use client";
import { useState } from "react";

export default function AddProducts() {
  const [form, setForm] = useState({
    name: "",
    price: "",
    regularPrice: "",
    status: "In Stock",
    productCode: "",
    brand: "",
    keyFeatures: {
      display: "",
      processor: "",
      camera: "",
      battery: "",
      others: "",
    },
    ramStorage: ["", ""],
    color: ["", "", ""],
    image: "",
  });

  //  Handle normal input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle keyFeatures object
  const handleKeyFeaturesChange = (e) => {
    setForm({
      ...form,
      keyFeatures: { ...form.keyFeatures, [e.target.name]: e.target.value },
    });
  };

  //  Handle array fields (ramStorage, color)
  const handleArrayChange = (e, index, field) => {
    const newArray = [...form[field]];
    newArray[index] = e.target.value;
    setForm({ ...form, [field]: newArray });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Final Product Data:", form);
    // 👉 Call your API (POST /api/products) to save in MongoDB
    const res = await fetch(
      "https://next-mobile-h7e7bf2jk-rayhanronys-projects.vercel.app/api/product",
      {
        method: "POST",
        body: JSON.stringify(form),
      }
    );
    const postedRes = await res.json();
    console.log("posted", postedRes);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-10">
      <div className="w-full max-w-3xl bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-2xl font-bold text-center mb-6">Add New Product</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Product Name */}
          <div>
            <label className="block text-gray-600">Product Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 mt-1 border rounded-lg"
              placeholder="Samsung Galaxy A26 5G"
            />
          </div>

          {/* Price & Regular Price */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-600">Price</label>
              <input
                type="text"
                name="price"
                value={form.price}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 mt-1 border rounded-lg"
                placeholder="35,900৳"
              />
            </div>
            <div>
              <label className="block text-gray-600">Regular Price</label>
              <input
                type="text"
                name="regularPrice"
                value={form.regularPrice}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 mt-1 border rounded-lg"
                placeholder="37,499৳"
              />
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="block text-gray-600">Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full px-4 py-2 mt-1 border rounded-lg"
            >
              <option>In Stock</option>
              <option>Out of Stock</option>
              <option>Coming Soon</option>
            </select>
          </div>

          {/* Product Code */}
          <div>
            <label className="block text-gray-600">Product Code</label>
            <input
              type="text"
              name="productCode"
              value={form.productCode}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 mt-1 border rounded-lg"
              placeholder="42690"
            />
          </div>

          {/* Brand */}
          <div>
            <label className="block text-gray-600">Brand</label>
            <input
              type="text"
              name="brand"
              value={form.brand}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 mt-1 border rounded-lg"
              placeholder="Samsung"
            />
          </div>

          {/* Key Features (Object) */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-600">Display</label>
              <input
                type="text"
                name="display"
                value={form.keyFeatures.display}
                onChange={handleKeyFeaturesChange}
                className="w-full px-4 py-2 mt-1 border rounded-lg"
                placeholder="6.7'' FHD+ Super AMOLED"
              />
            </div>
            <div>
              <label className="block text-gray-600">Processor</label>
              <input
                type="text"
                name="processor"
                value={form.keyFeatures.processor}
                onChange={handleKeyFeaturesChange}
                className="w-full px-4 py-2 mt-1 border rounded-lg"
                placeholder="Exynos 1280"
              />
            </div>
            <div>
              <label className="block text-gray-600">Camera</label>
              <input
                type="text"
                name="camera"
                value={form.keyFeatures.camera}
                onChange={handleKeyFeaturesChange}
                className="w-full px-4 py-2 mt-1 border rounded-lg"
                placeholder="50+8+2MP"
              />
            </div>
            <div>
              <label className="block text-gray-600">Battery</label>
              <input
                type="text"
                name="battery"
                value={form.keyFeatures.battery}
                onChange={handleKeyFeaturesChange}
                className="w-full px-4 py-2 mt-1 border rounded-lg"
                placeholder="5000mAh"
              />
            </div>
          </div>

          {/* RAM / Storage (Array) */}
          <div>
            <label className="block text-gray-600">RAM / Storage</label>
            {form.ramStorage.map((val, idx) => (
              <input
                key={idx}
                type="text"
                value={val}
                onChange={(e) => handleArrayChange(e, idx, "ramStorage")}
                className="w-full px-4 py-2 mt-1 border rounded-lg"
                placeholder={idx === 0 ? "8GB" : "128GB"}
              />
            ))}
          </div>

          {/* Color (Array) */}
          <div>
            <label className="block text-gray-600">Colors</label>
            {form.color.map((val, idx) => (
              <input
                key={idx}
                type="text"
                value={val}
                onChange={(e) => handleArrayChange(e, idx, "color")}
                className="w-full px-4 py-2 mt-1 border rounded-lg"
                placeholder={["Black", "Mint", "White"][idx]}
              />
            ))}
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-gray-600">Image URL</label>
            <input
              type="url"
              name="image"
              value={form.image}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 mt-1 border rounded-lg"
              placeholder="https://i.ibb.co/xxxx/phone.jpg"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
          >
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
}
