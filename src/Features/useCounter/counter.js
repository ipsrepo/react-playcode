import React, {Fragment} from 'react';
import useCounter from './useCounter';

const Counter = () => {
    const {count, increment, remove: decrement} = useCounter(0)
    return (
        <Fragment>
            <h2>Count : {count}</h2>
            <button onClick={increment}>Increase</button>
            <button onClick={decrement}>Decrease</button>
        </Fragment>
    );

}
export default Counter;
