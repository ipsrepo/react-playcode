import React, {useMemo, useState} from 'react';

const MemoCounter = () => {
    const [counterOne, setCounterOne] = useState(0);
    const [counterTwo, setCounterTwo] = useState(0);

    const isEven = useMemo(() => {
        let i = 0;
        while (i < 2000000000) i++;
        return counterOne % 2 === 0;
    }, [counterOne]);

    return (
        <>
            <button onClick={() => setCounterOne(counterOne + 1)}>CounterOne - {counterOne}</button>
            <br/><span>{isEven ? 'Even' : 'Odd'}</span>
            <br/>
            <br/>
            <br/>
            <button onClick={() => setCounterTwo(counterTwo + 1)}>CounterTwo - {counterTwo}</button>
        </>
    );

}
export default MemoCounter;
