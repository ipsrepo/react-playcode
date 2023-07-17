import {createSlice} from '@reduxjs/toolkit';

const initialState = {
    numOfCakes: 10
}

const cakeSlice = createSlice({
    name: 'cake',
    initialState,
    reducers: {
        orderCakes: (state) => {
            state.numOfCakes--;
        },
        reStockCakes: (state, action) => {
            state.numOfCakes += +action.payload
        }
    }
});

export default cakeSlice.reducer;
export const {orderCakes, reStockCakes} = cakeSlice.actions;
