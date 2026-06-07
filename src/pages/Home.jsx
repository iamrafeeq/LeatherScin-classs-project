import { useState } from "react";
import Header from "../components/header/Header";
import Navigationbar from "../components/header/Navigationbar";
import Herosection from "../components/Herosection";
import Men from "./Men";
import Women from "./Women";
import AbouteFashion from "../components/homecomponent/AbouteFashion";
import WomenLeather from "../components/homecomponent/WomenLeather";
import MenLeather from "../components/homecomponent/MenLeather";
import BestSelling from "../components/homecomponent/BestSelling";
import  LeatherjacketMen from "../components/homecomponent/LeatherjacketMen"

import '../assets/style/swiper.css'
import Allcollectionbtn from "../components/homecomponent/Allcollectionbtn";
import BestSellingWomenCollection from "../components/homecomponent/BestSellingWomenCollection";
import LeatherjacketWomen from "../components/homecomponent/LeatherjacketWomen"
import Sidebar from "../components/sidebar/Sidebar";

const Home = () => {
  const [activeMenu, setActiveMenu] = useState("");

  return (
    <>
      <Header />
    
  <Sidebar />
      <div className="relative " onMouseLeave={() => setActiveMenu("")}>
        <Navigationbar
          onMenHover={() => setActiveMenu("men")}
          onWomenHover={() => setActiveMenu("women")}
        />

        {activeMenu && (
          <div className="absolute left-0 top-full z-50 w-full">
            {activeMenu === "men" && <Men />}
            {activeMenu === "women" && <Women />}
          </div>
        )}
      </div>
      

      <Herosection />
      <AbouteFashion/>
      {/* need to make space between the two sections */}
  
          <WomenLeather/>
      <MenLeather/>
      <BestSelling/>
      <LeatherjacketMen/>
      <Allcollectionbtn/>
      <BestSellingWomenCollection/>
      <LeatherjacketWomen/>
  <Allcollectionbtn/>
    
 
    
    
    </>
  );
};

export default Home;
