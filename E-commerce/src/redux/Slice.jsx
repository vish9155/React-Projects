import { createSlice } from "@reduxjs/toolkit"

let initialState = {
    items: localStorage.getItem("data") ? JSON.parse(localStorage.getItem("data")) : []
}

let CartSlice = createSlice({
    name: "CartSlice",
    initialState,
    reducers: {
        additems: (state, action) => {
            state.items.push(action.payload)
            localStorage.setItem("data", JSON.stringify(state.items))
        },
        deleteitems: (state, action) => {
            let cartdelete = state.items.filter(cartitem => cartitem.id !== action.payload.id)
            state.items = cartdelete
            localStorage.setItem("data", JSON.stringify(cartdelete))
        },
        incrementQ: (state, action) => {
            let increment = state.items.find((item) => item.id === action.payload);
            if (increment) {
                increment.quantity = increment.quantity ? increment.quantity += 1 : 1
                localStorage.setItem("data", JSON.stringify(state.items))
            }
        },
        decrementQ: (state, action) => {
            let decrement = state.items.find((item) => item.id === action.payload);
            if (decrement && decrement.quantity > 0) {
                decrement.quantity = decrement.quantity -= 1
                localStorage.setItem("data", JSON.stringify(state.items))
            }
        },

        clearAll: (state) => {
            state.items = []
        }
    }
})

export let { additems, deleteitems, decrementQ, incrementQ, clearAll } = CartSlice.actions;
export default CartSlice.reducer;