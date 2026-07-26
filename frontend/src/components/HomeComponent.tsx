import { useLocation } from "react-router-dom";
import BrandListComponent from "./BrandListComponent";
import HeroComponent from "./HeroComponent";
import AboutComponent from "./AboutComponent";




export default function HomeComponent() {
  const location = useLocation();
  
 return(
 <>
       <HeroComponent />    
      {location.pathname === "/brands" && <BrandListComponent />}
      {location.pathname === "/" && <AboutComponent />}
  </>
  )
}


