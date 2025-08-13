import { configureStore } from "@reduxjs/toolkit";
import shopreducer from "./shopslice";

export const store=configureStore({
    reducer:{
        cart:shopreducer
    }
})