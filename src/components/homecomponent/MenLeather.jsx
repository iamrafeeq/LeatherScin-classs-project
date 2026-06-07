import React, { useRef } from "react";
import menleather2 from "../../assets/image/herosection/scin-home-category-men.webp";
import menleather from "../../assets/image/herosection/scin-home-category-mens2.webp";
import { motion, useInView } from "motion/react";
const MenLeather = () => {
  const ref = useRef(null);
  const IsInview = useInView(ref, {
    once: true,
    margin: "-100px",
  });

  return (
    <>
      <div
        ref={ref}
        className="flex flex-col md:flex-row pt-[70px] px-4 sm:px-10 lg:px-[150px] gap-6">
      
        <motion.div className="group w-full md:w-1/2 flex flex-col  mt-10">
          <motion.div
            className="overflow-hidden w-full h-[900px]  sm:h-[400px]"
            initial={{ x: -150, opacity: 0 }}
            animate={IsInview ? { x: 0, opacity: 1 } : { x: -150, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
          >
            <img
              src={menleather2}
              alt="Men Leather"
              className=" w-full h-full object-cover-fit scale-[1.2] group-hover:scale-[1] transition-none group-hover:transition-transform group-hover:duration-1000"
            />
          </motion.div>
          <div className="bg-white px-4 py-3">
            <p className="text-gray-500 font-bold text-[15px]">
              20% OFF USD 249.99
            </p>
            <p className="text-xs text-gray-600 mt-1 uppercase tracking-wide">
              Men Biker Leather Jackets
            </p>
          </div>
        </motion.div>

        <motion.div
          className="group w-full md:w-1/2 overflow-hidden h-[300px] sm:h-[500px]"
          inherit={{ y: -150, opacity: 0 }}
          animate={IsInview ? { y: 0, opacity: 1 } : { y: -150, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
        >
          <img
            src={menleather}
            alt="Men Leather"
            className="w-full h-full object-cover-fit scale-[1] group-hover:scale-[1.2] transition-none group-hover:transition-transform group-hover:duration-1000"
          />
        </motion.div>
      </div>
    </>
  );
};

export default MenLeather;
