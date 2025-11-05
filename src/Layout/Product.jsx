import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";


// 🧩 একটাই ডাটা — category_id দিয়ে চেনা যাবে
const products = [
  { id: 1, category_id: 1, name: "Chocolate Cake", price: 450, unit: "pcs", image: "https://i.ibb.co.com/CpxHjYdp/slider-1.png" },
  { id: 2, category_id: 1, name: "Fresh Milk", price: 90, unit: "L", image: "https://i.ibb.co.com/pBWDwPKp/thumbnail-7.jpg" },
  { id: 3, category_id: 2, name: "Green Tea", price: 150, unit: "box", image: "https://i.ibb.co.com/8nnjVDnh/product-16-1.jpg" },
  { id: 4, category_id: 2, name: "Black Coffee", price: 180, unit: "jar", image: "https://i.ibb.co.com/6cQYLvTW/product-16-4.jpg" },
  { id: 5, category_id: 3, name: "Cat Food", price: 250, unit: "kg", image: "https://i.ibb.co.com/wZ96dDnT/product-16-3.jpg" },
  { id: 6, category_id: 3, name: "Dog Biscuit", price: 300, unit: "box", image: "https://i.ibb.co.com/QvXpY8QQ/about-2.png" },
  { id: 7, category_id: 4, name: "Potato", price: 40, unit: "kg", image: "https://i.ibb.co.com/B2jF4zKT/product-16-2.jpg" },
  { id: 8, category_id: 4, name: "Tomato", price: 80, unit: "kg", image: "https://i.ibb.co.com/vxgX19WV/about-4.png" },
  { id: 9, category_id: 4, name: "Carrot", price: 100, unit: "kg", image: "https://i.ibb.co.com/QvXpY8QQ/about-2.png" },
];

// 🧩 Category নাম গুলো
const categories = [
  { id: 1, name: "Cake & Milk" },
  { id: 2, name: "Coffees & Teas" },
  { id: 3, name: "Pet Foods" },
  { id: 4, name: "Vegetables" },
];

const Product = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  // 🧩 Filter Logic — একটাই লাইন!
  const shownProducts = selectedCategory
    ? products.filter((item) => item.category_id === selectedCategory)
    : products;

  return (
    <div className="bg-white px-8 py-10">
      {/* 🏷️ Category Menu */}
      <div className="flex flex-wrap justify-center gap-4 mb-6">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2 rounded-full border transition ${
              selectedCategory === cat.id
                ? "bg-green-500 text-white"
                : "bg-gray-100 hover:bg-green-100 text-gray-700"
            }`}
          >
            {cat.name}
          </button>
        ))}
        <button
          onClick={() => setSelectedCategory(null)}
          className={`px-4 py-2 rounded-full border ${
            selectedCategory === null
              ? "bg-green-500 text-white"
              : "bg-gray-100 hover:bg-green-100 text-gray-700"
          }`}
        >
          All
        </button>
      </div>

      {/* 🛒 Product Slider */}
      <Swiper
        modules={[Navigation, Autoplay]}
        navigation
        autoplay={{ delay: 2000 }}
        spaceBetween={20}
        slidesPerView={6}
        loop
        breakpoints={{
          320: { slidesPerView: 2 },
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 5 },
        }}
      >
        {shownProducts.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="bg-green-50 hover:bg-green-100 cursor-pointer rounded-2xl shadow-sm border p-4 text-center transition-transform hover:-translate-y-1 hover:shadow-md">
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 mx-auto mb-3 object-cover rounded-xl"
              />
              <h3 className="font-semibold text-gray-800">{item.name}</h3>
              <p className="text-gray-700 font-semibold text-sm">
                ৳{item.price} / {item.unit}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Product;
