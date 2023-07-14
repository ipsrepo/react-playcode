import {FETCH_POST_ERROR, FETCH_POST_SUCCESS, FETCHING_POST} from './postAction';

const initState = {
    items: [],
    isLoading: false,
    error: null
}

const postReducer = (state = initState, action) => {
    switch (action.type) {
        case FETCHING_POST:
            return {
                ...state,
                isLoading: true,
            };
        case FETCH_POST_SUCCESS:
            return {
                ...state,
                isLoading: false,
                error: null,
                items: action.payload
            };
        case FETCH_POST_ERROR:
            return {
                ...state,
                items: [],
                isLoading: false,
                error: action.error
            };
        default:
            return state;
    }
}

export default postReducer;
