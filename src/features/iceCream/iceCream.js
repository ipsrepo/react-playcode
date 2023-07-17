import React, {useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {orderIceCreams, reStockIceCreams} from './iceCreamSlice';

const IceCream = () => {
    const iceCream = useSelector(state => state.iceCream);
    const dispatcher = useDispatch();
    const [value, setValue] = useState(1);

    return (
        <div>
            <h2> Ice Cream </h2>
            <p>Number of ice cream : <h4>{iceCream.numOfIceCreams}</h4></p>
            <button onClick={()=> dispatcher(orderIceCreams())}>Order Ice Cream</button>

            <div className='restock-container'>
                <input type='number' value={value} onChange={(e)=> setValue(e.target.value)} />
                <button onClick={() => dispatcher(reStockIceCreams(value))}>Restock Ice Cream</button>
            </div>
        </div>
    );

}
export default IceCream;
