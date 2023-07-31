import {useState} from 'react';

const Counter = () => {

    const [count, setCount] = useState(0);
    const [amount, setAmount] = useState(0)

    const counterHandler = () => {
        setCount((preState) => (preState + 1))
    }

    return (
        <>
            <h3>{count}</h3>
            <button onClick={counterHandler}>Increment</button>
            <input type='number' value={amount} onChange={(e) => setAmount(parseInt(e.target.value))}/>
            <button onClick={() => setCount(amount)}>Set</button>
        </>
    );

}
export default Counter;
