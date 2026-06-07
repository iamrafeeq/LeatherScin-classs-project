
import womenImage1 from "../assets/image/homepageimg/women-leather1.webp";
import womenImage2 from "../assets/image/homepageimg/women-leather2.webp";
const Women = () => {
    const menItems = [
    "Aviator Leather Jackets",
    "Bomber Leather Jackets",
    "Biker Leather Jackets",
    "Leather Puffer Jackets",
    "Oversized Leather Jackets",
    "Varsity Leather Jackets",
    "Cafe Racer Leather Jackets",
    "Shearling Leather Jackets",
    "Leather Shirts",
    "New Arrivals",
  ];

  const customItems = [
    "Custom Aviator Leather Jackets",
    "Custom Bomber Leather Jackets",
    "Custom Biker Leather Jackets",
    "Custom Shearling Leather Jackets",
    "Custom Leather Coats & Blazers",
    "Custom Leather Vests",
  ];
  return (

    <div className="flex  px-[30px] py-6 bg-white justify-between mx-[60px] rounded-[10px]">

      {/* Men Leather Jackets */}
      <div className="min-w-[180px]">
        <h2 className="text-[#7a3b10] text-[15px] font-medium border-b-2 border-[#7a3b10] pb-1.5 mb-3">
          Women Leather Jackets
        </h2>
        <ul className="flex flex-col gap-2">
          {menItems.map((item, i) => (
            <li key={i} className="flex items-center gap-1.5 text-[16px] text-gray-800 cursor-pointer hover:text-[#7a3b10]">
              <span className="text-[#7a3b10] text-xs">›</span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Custom Leather Jackets */}
      <div className="min-w-[210px]">
        <h2 className="text-[#7a3b10] text-[15px] font-medium border-b-2 border-[#7a3b10] pb-1.5 mb-3">
          Custom Leather Jackets for Women
        </h2>
        <ul className="flex flex-col gap-2">
          {customItems.map((item, i) => (
            <li key={i} className="flex items-center gap-1.5 text-[16px] text-gray-800 cursor-pointer hover:text-[#7a3b10]">
              <span className="text-[#7a3b10] text-xs">›</span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Product Images */}
<div className="flex gap-3">
  
  <div className="flex flex-col cursor-pointer">
    <img
      src={womenImage2}
      alt="Leather Vests"
      className="w-full h-[320px] object-cover object-top rounded-[10px] hover:scale-105 transition-transform duration-300"
    />
    <p className="text-[20px] font-medium text-gray-800 mt-2 text-center">
      Leather Vests
    </p>
  </div>

  <div className="flex flex-col cursor-pointer">
    <img
      src={womenImage1}
      alt="Leather Coats & Blazers"
      className="w-full h-[320px] object-cover object-top rounded-[10px] hover:scale-105 transition-transform duration-300"
    />
    <p className="text-[20px] font-medium text-gray-800 mt-2 text-center">
      Leather Coats & Blazers
    </p>
  </div>

</div>

    </div>
  );
  
}

export default Women
