import React from "react";
import womenleather from "../../assets/image/herosection/scin-home-category-women.webp";
import womenleather2 from "../../assets/image/herosection/scin-home-category-womens2.webp";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const WomenLeather = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div
      ref={ref}
      className="flex flex-col md:flex-row py-2 px-4 sm:px-10 lg:px-[150px] gap-6"
    >
      {/* Left image — slides in from the LEFT */}
      <motion.div
        className="group w-full md:w-1/2 overflow-hidden h-[300px] sm:h-[500px]"
        initial={{ x: -150, opacity: 0 }}
        animate={isInView ? { x: 0, opacity: 1 } : { x: -150, opacity: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <img
          src={womenleather}
          alt="Women Leather"
          className="w-full h-full object-cover-fit scale-[1] group-hover:scale-[1.2] transition-none group-hover:transition-transform group-hover:duration-1000"
        />
      </motion.div>

      {/* Right image — slides in from the TOP */}
      <motion.div className="group w-full md:w-1/2 flex flex-col">
        <motion.div
          className="overflow-hidden h-[400px] sm:h-[400px] mt-10  "
          initial={{ y: -150, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: -150, opacity: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        >
          <img
            src={womenleather2}
            alt="Women Leather"
            className="w-full h-full object-cover-fit scale-[1.2] group-hover:scale-[1] transition-none group-hover:transition-transform group-hover:duration-1000"
          />
        </motion.div>
        <div className="bg-white px-4 py-3">
          <p className="text-gray-500 font-bold text-[15px]">
            20% OFF USD 249.99
          </p>
          <p className="text-xs text-gray-600 mt-1 uppercase tracking-wide">
            Women Biker Leather Jackets
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default WomenLeather;
