import axios from 'axios';

export const FETCHING_POST = 'FETCHING_POST';
export const FETCH_POST_SUCCESS = 'FETCH_POST_SUCCESS';
export const FETCH_POST_ERROR = 'FETCH_POST_ERROR';

export const fetchPosts = () => async (dispatch, getState) => {
    dispatch({
        type: FETCHING_POST
    });

    try {
        await axios.get('https://jsonplaceholder.typicode.com/posts').then(response => {
            dispatch({
                type: FETCH_POST_SUCCESS,
                payload: response.data
            })
        }).catch(error => {
            throw new Error(error);
        })
    } catch (error) {
        console.log(error);
        dispatch({
            type: FETCH_POST_ERROR,
            error
        })
    }


}


// export const fetchPosts = () => {
//     return async (dispatch, getState) => {
//         const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
//         dispatch({
//             type: FETCH_POST_ACTION,
//             payload: response.data
//         })
//     }
// }

// export const fetchPosts = async () => {
//     const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
//
//     return {
//         type: 'FETCH_POST_ACTION',
//         payload: response.data
//     }
// }
