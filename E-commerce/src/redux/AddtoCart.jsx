import { useSelector } from "react-redux"
import { NavLink } from "react-router"

export default function Addtocart() {

     let cartselector=useSelector(state=>state.cart.items)
     console.log(cartselector)
    return (
        <>

            <div className="cart">
              <NavLink to={"/cart"}>
                <i class="fa-solid fa-cart-shopping carticon"></i>
                <div className="cart-item-count">{cartselector.length}</div>
              </NavLink>
            </div>

        </>
    )
}