    import cakeReducer from '../features/cake/cakeSlice';
    import iceCreamReducer from '../features/iceCream/iceCreamSlice';
    import userReducer from '../features/user/userSlice';
    import {configureStore} from '@reduxjs/toolkit';
    import {logger} from 'redux-logger/src';


const store = configureStore({
    reducer: {
        cake : cakeReducer,
        iceCream : iceCreamReducer,
        user : userReducer
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger)
})

export default store;
