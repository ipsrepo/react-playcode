import React, {useState} from 'react';

const StatesUpdate = () => {
    let a = 1;
    const [b, setB] = useState(1);
    return (
        <div className="App">
            <div className="container">
                <h1>{a}</h1>
                <button
                    className="button"
                    onClick={() => {
                        a++;
                        console.log(a);
                    }}
                >
                    stateless variable - a (let,const)
                </button>
            </div>

            <div className="container">
                <h1>{b}</h1>
                <button
                    className="button"
                    onClick={() => {
                        setB(b + 1);
                    }}
                >
                    stateful variable - b
                </button>
            </div>
        </div>
    );

}
export default StatesUpdate;
