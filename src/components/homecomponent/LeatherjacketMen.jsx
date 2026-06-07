import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import image1 from "../../assets/image/carouser-image/mens-aviator-leather-jackets2.webp";
import image2 from "../../assets/image/carouser-image/mens-biker-leather-jackets1.webp";
import image3 from "../../assets/image/carouser-image/mens-bomber-leather-jackets3.webp";
import image4 from "../../assets/image/carouser-image/mens-leather-coats-and-blazers4.webp";
import image5 from "../../assets/image/carouser-image/mens-leather-vests6.webp";
import image6 from "../../assets/image/carouser-image/mens-sherling-leather-jackets5.webp";

export default function App() {
  
  const ref = useRef(null);
  const animation = useInView(ref, { once: true, margin: "-100px" });

  const carouselImages = [
    {
      src: image1,
      alt: "Aviator leather jacket",
      title: "Men's Bomber Leather Jackets",
    },
    {
      src: image2,
      alt: "Biker leather jacket",
      title: "Men's Aviator Leather Jackets",
    },
    {
      src: image3,
      alt: "Bomber leather jacket",
      title: "Men's Leather Coats & Blazers",
    },
    {
      src: image4,
      alt: "Leather coat and blazer",
      title: "Men's Shearling Leather Jackets",
    },
    {
      src: image5,
      alt: "Leather vest",
      title: "Men's Leather Vests",
    },
    {
      src: image6,
      alt: "Shearling leather jacket",
      title: "Men's Shearling Leather Jackets",
    },
    {
      src: image1,
      alt: "Bomber leather jacket",
      title: "Men's Bomber Leather Jackets",
    },
    {
      src: image2,
      alt: "Biker leather jacket",
      title: "Men's Biker Leather Jackets",
    },
  ];

  return (
    <div ref={ref}>
      <Swiper
        slidesPerView={1}
        spaceBetween={0}
        pagination={{ clickable: true }}
        breakpoints={{
          640: { slidesPerView: 2, spaceBetween: 20 },
          768: { slidesPerView: 4, spaceBetween: 40 },
          1024: { slidesPerView: 5, spaceBetween: 50 },
        }}
        modules={[Pagination]}
        className="mySwiper"
      >
        {carouselImages.map((image, index) => (
          <SwiperSlide key={`${image.title}-${index}`}>
            <div className="group w-full overflow-hidden rounded-lg bg-white shadow-sm cursor-pointer">
              <div className="relative h-full w-full overflow-hidden bg-gray-100">
                <motion.img
                  src={image.src}
                  alt={image.alt}
                  initial={{ x: 150, opacity: 0 }}
                  animate={
                    animation ? { x: 0, opacity: 1 } : { x: 150, opacity: 0 }
                  }
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full w-full object-cover"
                />

                <div className="absolute bottom-4 right-4 bg-[#cd812d] text-white flex items-center gap-2 px-3 py-2 rounded overflow-hidden">
                  <span className="max-w-0 group-hover:max-w-[100px] overflow-hidden whitespace-nowrap transition-all duration-500 ease-in-out text-sm font-medium">
                    See Products
                  </span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0"
                    />
                  </svg>
                </div>
              </div>

              <div className="bg-white px-3 py-4">
                <motion.h3
                  className="min-h-[56px] text-base font-semibold leading-snug text-gray-900"
                  initial={{ x: 150, opacity: 0 }}
                  animate={
                    animation ? { x: 0, opacity: 1 } : { x: 150, opacity: 0 }
                  }
                  transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
                >
                  {image.title}
                </motion.h3>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
