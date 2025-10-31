import { useDispatch, useSelector } from "react-redux"
import { clearAll, decrementQ, deleteitems, incrementQ } from "./Slice";
import { useNavigate } from "react-router";
export default function CartListning() {
    let cartSelector = useSelector((state) => state.cart.items)
    let dispatch = useDispatch();
    let navigate = useNavigate()

    function handleplaceorder() {
        if (cartSelector.length === 0) {
            alert("Your Cart Is Empty Please Add Item In Your Cart  ")
            navigate("/")
        }
        else {
            localStorage.clear()
            dispatch(clearAll(cartSelector))
            alert("Your Order Is SuccessFully Placed.... Thank You ! ")
            navigate("/")
        }
    }

    return (
        <>

            <div className="cartitem">
                <div className="title"> <h1 className="cart-title">cartItems: <span>{cartSelector.length}</span></h1></div>
                {

                    cartSelector.length > 0 && cartSelector.map((item) => (

                        <div key={item.id} className="cart-content">

                            <div className="imgbox">
                                <img src={item.thumbnail} alt="" />
                            </div>
                            <div className="cart-details">
                                <div>  <h2 className="title">{item.title}</h2></div>
                                <div> <h4 className="brand">{item.brand}</h4></div>
                                <span className="price">${(item.quantity ? item.price * item.quantity : item.price).toFixed(2)}</span>

                               
                            </div>
                               <div className="data">
                                 <div className="cart-quantity">
                                    <button onClick={() => { dispatch(decrementQ(item.id)) }} >-</button>
                                    <span className="number">{item.quantity ? item.quantity : 1}</span>
                                    <button onClick={() => { dispatch(incrementQ(item.id)) }}>+</button>
                                </div>
                                <button id="btnremove" onClick={() => { dispatch(deleteitems(item)) }}>Remove To Cart</button>
                               </div>
                        </div>
                    ))
                }
                <div className="total">
                    Total Price: ${
                        cartSelector.length > 0 && cartSelector.reduce((sum, item) => item.quantity ? item.quantity * item.price + sum : item.price + sum, 0).toFixed(2)

                    }
                </div>
                <div className="buy">
                    <button onClick={handleplaceorder} >Place Order</button>
                </div>

            </div>


        </>
    )
}