import { FaTags, FaShippingFast, FaMoneyBillWave, FaBoxes, FaUndo } from "react-icons/fa";

const features = [
  { icon: <FaTags className="text-green-500" size={40} />, title: "Best prices & offers", text: "Orders $50 or more" },
  { icon: <FaShippingFast className="text-green-500" size={40} />, title: "Free delivery", text: "24/7 amazing services" },
  { icon: <FaMoneyBillWave className="text-green-500" size={40} />, title: "Great daily deal", text: "When you sign up" },
  { icon: <FaBoxes className="text-green-500" size={40} />, title: "Wide assortment", text: "Mega Discounts" },
  { icon: <FaUndo className="text-green-500" size={40} />, title: "Easy returns", text: "Within 30 days" },
];

export default function Features() {
  return (
    <div className="w-full flex justify-center py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 w-[90%]">
        {features.filter((item, i) => (
          <div key={i} className="flex items-center gap-3 bg-gray-100 p-5 rounded-xl shadow-sm hover:shadow-md transition">
            {item.icon}
            <div>
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
