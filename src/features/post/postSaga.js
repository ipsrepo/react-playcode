import axios from 'axios';
import {put, takeLatest, all} from'redux-saga/effects';
import {fetchPostsFailure, fetchPostsStarts, fetchPostsSuccess} from './postSlice';

function* fetchPostsSaga() {
    try {
        yield put(fetchPostsStarts());
        console.log('API call initiated');
        const response = yield axios.get('https://jsonplaceholder.typicode.com/posts');
        yield put(fetchPostsSuccess(response.data));
        console.log(response.data);
    } catch (error) {
        yield put(fetchPostsFailure(error));
    }
}

function* watchFetchPostsSaga() {
    yield takeLatest('post/fetchPosts', fetchPostsSaga);
}

export default function* postsSaga() {
    yield all([watchFetchPostsSaga()]);
}
