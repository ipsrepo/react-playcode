import React from 'react';
import useCounter from './useCounter';

const HooksCounter = () => {
    const {count, increment, decrement} = useCounter({initialCount: 10});

    return (
        <>
            <h2>{count}</h2>
            <button onClick={increment}>increment</button>
            <button onClick={decrement}>decrement</button>
        </>
    );

}
export default HooksCounter;
