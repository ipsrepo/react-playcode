import React, {Fragment} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {counterActions} from './counter';

const CounterApp = () => {
    const count = useSelector(state => state.counterStore.count);
    const dispatcher = useDispatch();


    function increment() {
        dispatcher(counterActions.add(count));
    }

    function decrement() {
        dispatcher(counterActions.reduce(count));
    }

    return (
        <Fragment>
            <h2>Count : {count}</h2>
            <button onClick={increment}>Increase</button>
            <button onClick={decrement}>Decrease</button>
        </Fragment>
    );

}
export default CounterApp;
