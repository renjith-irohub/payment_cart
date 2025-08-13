import { createSlice } from "@reduxjs/toolkit";
import { current } from '@reduxjs/toolkit';
const shopslice = createSlice({
    name: 'cart',
    initialState: {
        items: [],
        totalamount: 0
    },
    reducers: {
        additem: (state, action) => {
            const newitem = action.payload
            const existingitem = state.items.find(item => item.id === newitem.id)

            if (!existingitem) {
                state.items.push({ ...newitem, quantity: 1 })
            } else {
                existingitem.quantity += 1

            }
            state.totalamount = state.items.reduce((acc, item) => acc + item.price * item.quantity, 0)

        },
        removeitem: (state, action) => {
            const id = action.payload
            state.items = state.items.filter(item => item.id !== id)

            state.totalamount = state.items.reduce((acc, item) => acc + item.price * item.quantity, 0)
        },
        updatequantity: (state, action) => {
            const { id, quantity } = action.payload
            const existingitem = state.items.find(item => item.id == id)
            console.log(current(existingitem));

            existingitem.quantity = quantity
            state.totalamount = state.items.reduce((acc, item) => acc + item.quantity * item.price, 0)
        },


        clearcart: (state) => {
            state.items = []
            state.totalamount = 0
        }

    },
})

export const { removeitem, additem, updatequantity, clearcart } = shopslice.actions
export default shopslice.reducer