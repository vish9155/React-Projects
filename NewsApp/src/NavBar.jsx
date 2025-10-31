import { NavLink } from "react-router";

export default function NavBar({search,getdata,setsrch})
{
    return(
        <>
        <nav>
            <ul>
                <div className="logo"><li><NavLink className={"link"} to={"/"}>NewsApp</NavLink></li></div>
                <div className="links">
                    <li><NavLink className={"link"}>Home</NavLink></li>
                    <li><h2>TrendyNews</h2></li>
                    <div className="input" >
                        <input type="text" value={search} onChange={(e)=>{setsrch(e.target.value)}} />
                        <button onClick={getdata}>Search</button>
                    </div>
                </div>
            </ul>
        </nav>
        </>
    )
}