import React from "react";
import { IoIosArrowRoundForward } from "react-icons/io";

const Allcollectionbtn = () => {
  return (
    <button className="group bg-[#cd812d] text-black py-[15px] px-8 rounded-md hover:bg-[#b86f24] transition-colors duration-300 flex  m-auto gap-2 text-[18px] font-medium  mt-10">
      View All Collection
      <IoIosArrowRoundForward 
        className="text-2xl transition-transform duration-300 group-hover:translate-x-2" 
        style={{ animation: 'none' }}
        onMouseEnter={e => e.currentTarget.closest('button').classList.add('arrow-loop')}
      />
    </button>
  );
};

export default Allcollectionbtn;