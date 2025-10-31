import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"
import { fetchdata } from "./ProductSlice";
import { additems, deleteitems } from "./Slice";

export default function Products() {
    let dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchdata());
    }, [])

    let productSelector = useSelector((state) => state.product.items)
    console.log(productSelector)
    let cartselector = useSelector((state) => state.cart.items)
    console.log(cartselector)
    console.log(cartselector.length)


    return (
        <>
            <div className="cards">
                {
                    productSelector.length > 0 && productSelector.map((item) => (
                        <div className="card" key={item.id}>
                            <div className="info">
                                <div className="img-box">
                                    <img src={item.thumbnail} alt="" />
                                </div>
                                <div className="details">
                                    <div className="title">
                                        {
                                            item.title
                                        }
                                    </div>
                                    <div className="brand">
                                        {
                                            item.brand
                                        }
                                    </div>
                                    <div className="price">
                                        ${
                                            item.price
                                        }
                                    </div>
                                    <div className="rating">
                                        {
                                            item.rating
                                        }
                                    </div>
                                </div>
                                <div className="btntoggle">
                                    {
                                        cartselector.length > 0 && cartselector.find(cartitem => cartitem.id === item.id) ?
                                            <button id="btnremove" onClick={() => { dispatch(deleteitems(item)) }}>Remove To Cart</button> :
                                            <button id="btnadd" onClick={() => { dispatch(additems(item)) }}>Add To Cart</button>
                                    }
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </>
    )
}