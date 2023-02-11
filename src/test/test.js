import React, { useState} from 'react';
import List from './list';

const Test = () => {
    const [count, setCount] = useState(0);

    const setItemCount = (count) => {
        setCount(count);
    };

    return (
        <div className="App">
            <h2>Count {count}</h2>
            <List setItemCount={setItemCount} />
        </div>
    );

}
export default Test;
