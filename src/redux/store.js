import {configureStore} from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import productReducer from "./productSlice";
import orderReducer from "./orderSlice"

const store = configureStore({
    reducer:{
        userState:userReducer,
        productState:productReducer,
        orderState:orderReducer,
    }
});


export default store;