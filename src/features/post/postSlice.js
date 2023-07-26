import {createSlice} from '@reduxjs/toolkit';

const initialState = {
    isLoading: false,
    posts: [],
    error: null
}

const postSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {
        fetchPostsStarts: (state) => {
            state.isLoading = true;
            state.error = null;
        },
        fetchPostsSuccess: (state, action) => {
            state.isLoading = false;
            state.posts = action.payload;
            state.error = null;
        },
        fetchPostsFailure: (state, action) => {
            state.isLoading = false;
            state.error = action.payload;
        },
    }
})

export default postSlice.reducer;

export const {fetchPostsStarts, fetchPostsSuccess, fetchPostsFailure} = postSlice.actions;
