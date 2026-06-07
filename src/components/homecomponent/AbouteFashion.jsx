import React from "react";

const AbouteFashion = () => {
  const title = ["Luxurious, High Fashion, Real Leather Jackets by SCIN"];

  const details = [
    "SCIN brings you a rich collection of high-fashion, winter leather jackets, crafted with 100% real leather for a luxurious look and feel. Made with high quality raw materials and full-grain leather, our leather jackets age well and are built to last. We specialize in vintage-traditional looks and bring to you leather outerwear that honors the classic leather jacket look with a touch of modern elegance. The artisan cuts, clean stitching, and the perfect fit gives them a luxe appeal, creating a signature silhouette that reflects your personal style and makes SCIN leather jackets a must have in your fashion wardrobe. Explore our vast collection and get these stylish and durable leather jackets for yourself now!",
  ];

  return (
    <>
      <div className="w-full bg-[#f5f5f5] py-16 px-5 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-[1200px] ">
          <h1 className="text-3xl font-bold text-gray-800 mb-4 text-center">{title}</h1>
          
          <h2 className="text-lg text-gray-800">{details}</h2>
        </div>
      </div>
    </>
  );
};

export default AbouteFashion;
