
import { motion, useInView } from "motion/react";
import React, { useRef } from "react";
const BestSellingWomenCollection = () => {

  const title = ["Our Best-selling Women’s Fashion Leather Jackets"];
  const description = [
"Upgrade your wardrobe with the luxurious, timeless, and fashionable women's leather jackets by SCIN. Whether you want to unleash your inner diva or just want a classy yet minimalist look, SCIN has the perfect leather piece to complement your style. Our collection of"
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-200px" });



  return (
    <motion.div
      ref={ref}
      className="w-full h-full py-5 px-4 sm:px-10 lg:pr-[600px] lg:pl-[60px] lg:pt-[50px] lg:pb-[60px]"
    >
      <motion.h2
        className="text-3xl font-bold text-[#6B3A2A] inline-block border-b-2 border-[#6B3A2A] pb-1 mb-4"
        initial={{ x: 150, opacity: 0 }}
        animate={isInView ? { x: 0, opacity: 1 } : { x: 200, opacity: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        {title}
      </motion.h2>
      <motion.h3
        className="text-gray-700 leading-relaxed"
        initial={{ x: 150, opacity: 0 }}
        animate={isInView ? { x: 0, opacity: 1 } : { x: 200, opacity: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        {description}
      </motion.h3>
    </motion.div>
  );
}

export default BestSellingWomenCollection
