import {configureStore} from '@reduxjs/toolkit';
import counterReducer from '../../redux/reducer/counterReducer';

const store = configureStore({
    reducer: {
        counterStore : counterReducer
    }
});

export default store;
