import { motion, useInView } from "motion/react";
import React, { useRef } from "react";

const BestSelling = () => {
  const title = ["Our Best-Selling Men's Leather Jackets"];
  const description = [
"Introducing our collection of men’s leather jackets. Crafted with 100% real leather and the finest raw material, our men’s leather jackets promise the perfect fit, modern look and superior durability. Shop now for a bold and fashionable look with our premium leather jackets."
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
};

export default BestSelling;
