import { NavLink } from "react-router";
import Addtocart from "./redux/AddtoCart";

export default function NavBar()
{

    return(
        <>
          <nav>
            <ul>
                <div className="logo">
                    <li><NavLink to={"/"} className={"link"}>E-Commerce</NavLink></li>
                </div>
                <div className="links">
                
                        <li ><NavLink to={"/"} className="link">Home</NavLink></li>
                    
                        <li ><NavLink to={"/about"} className="link">About</NavLink></li>
                    
                        <li ><NavLink to={"/login"} className="link">Login</NavLink></li>
                    
                    <Addtocart />
                </div>
            </ul>
          </nav>
        </>
    )
}