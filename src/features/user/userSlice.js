import axios from 'axios';
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';


const initialState = {
  isLoading: false,
    users : [],
    error: null
};

export const fetchUsersThunk = createAsyncThunk('users/fetchUsers', async () => {
    return axios.get('https://jsonplaceholder.typicode.com/users')
        .then(res=> res.data)
})

const userSlice = createSlice({
    name : 'users',
    initialState,
   extraReducers: builder => {
        builder.addCase(fetchUsersThunk.pending, state => {
            state.isLoading = true;
            state.users = [];
        })
       builder.addCase(fetchUsersThunk.fulfilled, (state, action) => {
            state.isLoading = false;
            state.users = action.payload;
            state.error = '';
        })
       builder.addCase(fetchUsersThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.users = [];
            state.error = action.error.message;
        })
   }
})

export default userSlice.reducer;
