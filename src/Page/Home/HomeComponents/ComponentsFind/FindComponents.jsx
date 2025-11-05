import React from "react";
import { FaTags, FaTruck, FaUndo, FaSmile, FaGift, FaBoxOpen, FaUsers } from "react-icons/fa";

const features = [
  {
    id: 1,
    icon: <FaTags className="text-green-600 text-5xl mx-auto mb-4" />,
    title: "Best Prices & Offers",
    description:
      "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form.",
  },
  {
    id: 2,
    icon: <FaBoxOpen className="text-green-600 text-5xl mx-auto mb-4" />,
    title: "Wide Assortment",
    description:
      "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form.",
  },
  {
    id: 3,
    icon: <FaTruck className="text-green-600 text-5xl mx-auto mb-4" />,
    title: "Free Delivery",
    description:
      "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form.",
  },
  {
    id: 4,
    icon: <FaUndo className="text-green-600 text-5xl mx-auto mb-4" />,
    title: "Easy Returns",
    description:
      "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form.",
  },
  {
    id: 5,
    icon: <FaSmile className="text-green-600 text-5xl mx-auto mb-4" />,
    title: "100% Satisfaction",
    description:
      "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form.",
  },
  {
    id: 6,
    icon: <FaGift className="text-green-600 text-5xl mx-auto mb-4" />,
    title: "Great Daily Deal",
    description:
      "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form.",
  },
];

const Features = () => {
  return (
    <div className="bg-white py-12 px-10 md:px-12">
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
        Why Choose Us
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {features.map((item) => (
          <div
            key={item.id}
            className="bg-white border rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition hover:-translate-y-1"
          >
            {item.icon}
            <h3 className="font-semibold text-xl text-gray-800 mb-3">
              {item.title}
            </h3>
            <p className="text-gray-600 text-sm mb-4">{item.description}</p>
            <a
              href="#"
              className="text-green-600 font-semibold text-sm hover:underline"
            >
              Read more
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;
