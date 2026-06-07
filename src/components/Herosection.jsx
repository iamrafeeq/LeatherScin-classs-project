import { useState } from "react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import heroimg1 from "../assets/image/herosection/men-leather-jacket2.webp";
import heroimg2 from "../assets/image/herosection/women-leather-jackets1.webp";

const slides = [
  {
    image: heroimg1,
    title: "Men Leather Jackets",
    subtitle: "Premium leather layers built for daily wear.",
    cta: "Shop Men",
  },
  {
    image: heroimg2,
    title: "Women Leather Jackets",
    subtitle: "Tailored silhouettes with a clean modern finish.",
    cta: "Shop Women",
  },
];

const Herosection = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const showPreviousSlide = () => {
    setActiveSlide((current) =>
      current === 0 ? slides.length - 1 : current - 1
    );
  };

  const showNextSlide = () => {
    setActiveSlide((current) =>
      current === slides.length - 1 ? 0 : current + 1
    );
  };

  const currentSlide = slides[activeSlide];

  return (
    <section className="relative w-full overflow-hidden bg-black">
      <div className="relative h-[270px] w-full md:h-[350px] lg:h-[450px] object-cover">

        <img
          src={currentSlide.image}
          alt={currentSlide.title}
          className="h-[270px] w-full object-cover object-center md:h-[350px] lg:h-[450px]"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-transparent" />

        <div className="absolute inset-y-0 left-0 flex w-full items-center px-5 sm:px-10 lg:px-20">
          <div className="max-w-[520px] text-white">
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              {currentSlide.title}
            </h1>
            <p className="mt-4 max-w-[420px] text-base text-white/85 sm:text-lg">
              {currentSlide.subtitle}
            </p>
            <button className="mt-7 bg-[#ca9154] px-7 py-3 text-sm font-semibold uppercase tracking-wide text-black transition hover:bg-white">
              {currentSlide.cta}
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={showPreviousSlide}
          aria-label="Previous hero slide"
          className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-white/85 text-black transition hover:bg-white sm:left-6"
        >
          <HiChevronLeft className="h-7 w-7" />
        </button>

        <button
          type="button"
          onClick={showNextSlide}
          aria-label="Next hero slide"
          className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-white/85 text-black transition hover:bg-white sm:right-6"
        >
          <HiChevronRight className="h-7 w-7" />
        </button>

        <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-3">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => setActiveSlide(index)}
              aria-label={`Show ${slide.title}`}
              className={`h-3 w-3 rounded-full transition ${
                activeSlide === index ? "bg-[#ca9154]" : "bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Herosection;
