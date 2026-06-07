import React from "react";

const Sidebar = () => {
  return (
    <>
      <div
        className={
          "w-full bg-gray-800 transform h-screen opacity-60  fixed top-0 left-0 z-10  transition-opacity duration-300"
        }
      >
        <div className="w-64 bg-gray-800 text-white h-screen opacity-110  fixed top-0 left-0 z-10">
          <h1>Sidebar</h1>
        </div>


      </div>
    </>
  );
};

export default Sidebar;
