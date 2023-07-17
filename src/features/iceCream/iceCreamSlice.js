import {createSlice} from '@reduxjs/toolkit';
import {orderCakes} from '../cake/cakeSlice';

const initialState = {
    numOfIceCreams : 20,
}

const iceCreamSlice = createSlice({
    name : 'iceCream',
    initialState,
    reducers : {
        orderIceCreams : (state) => {
            state.numOfIceCreams--;
        },
        reStockIceCreams : (state, action) => {
            state.numOfIceCreams += +action.payload;
        }
    },

    // Approach #1
    // extraReducers: {
    //     ['cake/orderCakes'] : (state) => {
    //         state.numOfIceCreams--
    //     }
    // }

    // Approach #2 with builder function

    extraReducers: (builder)=> {
        builder.addCase(orderCakes, state => {
            state.numOfIceCreams--;
        })
    }

});

export default iceCreamSlice.reducer;
export const {orderIceCreams, reStockIceCreams} = iceCreamSlice.actions
