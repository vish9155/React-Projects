import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";

export let fetchdata=createAsyncThunk("product",async()=>{
    let resp=await fetch("https://dummyjson.com/products");
    let data=await resp.json();
    console.log(data)
    console.log(data.products)
    return data.products
})

let initialState={
    items:[],
    status:undefined,
    error:null
}

let ProductSlice=createSlice({
    name:"ProductSlice",
    initialState,
    extraReducers:(builders)=>{
        builders.addCase(fetchdata.fulfilled,(state,action)=>{
            state.status="successed",
            state.items=action.payload
        })
    }
})

export default ProductSlice.reducer