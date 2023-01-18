import React, {useEffect, useState} from 'react';
import {store} from '../redux/store/store';
import {minusAction, plusAction} from '../redux/action/counterActions';

const Counter = (props) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        updateState();
        store.subscribe(updateState)
    }, []);

    const updateState = () => {
        const state = store.getState();
        setCount(state.count);
        console.log(state)
    }
    const incrementHandler = () => {
        store.dispatch(plusAction())
    }
    const decrementHandler = () => {
        store.dispatch(minusAction())
    }

    return (
        <div>
            <h3>Counter</h3>
            <p>{count}</p>
            <button onClick={incrementHandler}>Increment</button>
            <button onClick={decrementHandler}>Decrement</button>

        </div>
    );

}
export default Counter;
