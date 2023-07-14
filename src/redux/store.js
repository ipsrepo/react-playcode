import {applyMiddleware, createStore} from 'redux';
import postReducer from './postReducer';
import thunk from 'redux-thunk';

import {composeWithDevTools} from 'redux-devtools-extension';
import {logger} from 'redux-logger/src';

export const store = createStore(
    postReducer,
    composeWithDevTools(applyMiddleware(thunk, logger))
);
