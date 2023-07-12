import {createSlice} from "@reduxjs/toolkit";

const counter = createSlice({
    name : 'counter',
    initialState : {
        count : 0
    },
    reducers : {
        add(state){
            state.count += 1;
        },
        minus(state){
            state.count -= 1;
        }
    }
});

export const counterActions = counter.actions;

export default counter.reducer;

