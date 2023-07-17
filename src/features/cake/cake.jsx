import React, {useRef, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {orderCakes, reStockCakes} from './cakeSlice';

const Cake = () => {
    const cakes = useSelector(state => state.cake);
    const dispatcher = useDispatch();
    const [value, setValue] = useState(1);
    return (
        <div>
            <h2> Cakes</h2>
            <p>Number of cakes :<h4>{cakes.numOfCakes}</h4></p>
            <button onClick={() => dispatcher(orderCakes())}> Order Cake</button>
            <div className='restock-container'>
                <input value={value} onChange={(e)=> setValue(e.target.value)} />
                <button onClick={() => dispatcher(reStockCakes(value))}>Restock Cakes</button>
            </div>
        </div>
    );

}
export default Cake;
