import { HiChevronDown } from "react-icons/hi2";

const Navigationbar = ({ onMenHover, onWomenHover }) => {
  return (
    <div className="hidden lg:flex items-center justify-around gap-4 text-lg font-medium bg-[#ca9154] text-black py-[10px] px-4">
      <div className="flex gap-1 items-center justify-center cursor-pointer">
        <p className="mb-[6px] text-[20px] cursor-pointer">New Arrivals</p>
        <HiChevronDown />
      </div>

      <div
        className="flex gap-1 items-center justify-center cursor-pointer"
        onMouseEnter={onMenHover}
      >
        <p className="mb-[6px] text-[20px] cursor-pointer">Men</p>
        <HiChevronDown />
      </div>

      <div className="flex gap-1 items-center justify-center cursor-pointer"
      onMouseEnter={onWomenHover}
      >
        <p className="mb-[6px] text-[20px] cursor-pointer">Women</p>
        <HiChevronDown />
      </div>
    </div>
  );
};

export default Navigationbar;
