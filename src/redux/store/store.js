import {applyMiddleware, createStore} from 'redux';
import counterReducer from '../reducer/counterReducer';

const middleWare = applyMiddleware(loggerMiddleware)
export const store = createStore(counterReducer, middleWare);

// const loggerMiddleware = store => next => action => next(action)

function loggerMiddleware(store) { // Called only once.
    console.log('========calling loggerMiddleware===========');
    console.log('state: ' + store.getState().count);
    console.log('===================');
    return function (next) {     // Called only once.
        return function (action) {  // Called every action dispatched.
            console.log('=========Before ==========');
            console.log('state: ' + store.getState().count);
            console.log('===================');
            setTimeout(function () {
                const nextAction =  next(action);
                console.log('========== After =========');
                console.log('state: ' + store.getState().count);
                console.log('===================');
            }, 1000)

        }
    }
}
