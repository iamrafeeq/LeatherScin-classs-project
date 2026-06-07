// going to make https://www.leatherscin.com/ clone
import { TfiShoppingCart } from "react-icons/tfi";
import logo from "../../assets/image/logo.webp";
import { HiOutlineBars3 } from "react-icons/hi2";
import { CiSearch } from "react-icons/ci";
import { useState } from "react";
import { IoCloseCircle } from "react-icons/io5";
const Header = () => {

const [isSearchOpen, setIsSearchOpen] = useState(false);
// const [closeSearchOpen, setCloseSearchOpen] = useState(false);

const toggleSearch = () => {
  setIsSearchOpen(!isSearchOpen);
}

const closeSearch = () => {
  setIsSearchOpen(false);
}



  return (
    <>
<nav className="w-full overflow-x-hidden mb-[30px]">
  <div className="relative flex w-full items-center justify-between px-2 pt-[22px] sm:px-3 md:px-7 md:pt-[30px] lg:pr-[80px] lg:pl-[30px]">
    {
      (
        <div className={`fixed top-0 left-0 z-50 w-full  p-4 shadow-lg transition-all duration-300 ease-out ${isSearchOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"}`}>
          <input
            type="text"
            placeholder="Search by style or brand"
            className="w-full rounded-[50px] border border-gray-300 py-3 pl-4 pr-12 shadow-md outline-none"
          />
          <IoCloseCircle className="absolute right-5 top-1/2 -translate-y-1/2 h-8 w-8 text-gray-600 cursor-pointer" onClick={closeSearch}/>
        </div>
      )
    }
    {/* Left */}
    <div className="flex items-center gap-1 sm:gap-2 md:gap-3">

      <HiOutlineBars3
        className="text-[34px] text-black cursor-pointer transition-all duration-300 hover:scale-110 hover:text-[#5B2F17] sm:text-[40px] md:text-[50px]"
      />

      {/* Mobile Search Icon */}
      <CiSearch className="text-[28px] text-gray-600 cursor-pointer sm:text-[24px] lg:hidden"  onClick={toggleSearch} />


<div className="hidden lg:block"> 
      <img
        src={logo}
        alt="Logo"
        className="w-[120px] object-contain lg:w-[150px]"
      />
</div>
  
    </div>

    {/* Mobile Center Logo */}
    <div className="absolute left-1/2 -translate-x-1/2 lg:hidden">
      <img
        src={logo}
        alt="Logo"
        className="w-[120px] object-contain sm:w-[110px]"
      />
    </div>

    {/* Desktop Search Bar */}
    <div className="hidden lg:block relative w-full max-w-md mx-8">

      <input
        type="text"
        placeholder="Search by style or brand"
        className="w-full rounded-[50px] border border-gray-300 py-3 pl-4 pr-12 shadow-md outline-none"
      />

      <CiSearch className="absolute right-5 top-1/2 -translate-y-1/2 h-8 w-8 text-gray-600 cursor-pointer" />

    </div>




{/* Right */}
<div className="flex h-[40px] w-auto items-center justify-center gap-2 rounded-[50px] bg-white px-2 shadow-[0_4px_10px_rgba(0,0,0,0.2)] sm:h-[46px] sm:gap-3 sm:px-3 md:h-[42px] md:w-[180px] md:gap-4 md:px-4">

  <p className="text-xs font-medium text-gray-700 hover:text-[#5B2F17]  sm:text-sm lg:text-[18px]">
    Sign In
  </p>

  <TfiShoppingCart className="h-6 w-6 text-gray-600 cursor-pointer transition-transform duration-300 hover:scale-125 hover:text-[#5B2F17] sm:h-7 sm:w-7 lg:h-8 lg:w-8" />

</div>

  </div>
</nav>
    </>
  );
};

export default Header;
