import cakeReducer from '../features/cake/cakeSlice';
import iceCreamReducer from '../features/iceCream/iceCreamSlice';
import userReducer from '../features/user/userSlice';
import postReducer from '../features/post/postSlice';
import {configureStore} from '@reduxjs/toolkit';
import {logger} from 'redux-logger/src';
import createSagaMiddleware from 'redux-saga';
import rootSaga from '../features/post/rootSaga';

const sagaMiddleware = createSagaMiddleware();


const store = configureStore({
    reducer: {
        cake: cakeReducer,
        iceCream: iceCreamReducer,
        user: userReducer,
        post: postReducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(sagaMiddleware)
})
sagaMiddleware.run(rootSaga);

export default store;
