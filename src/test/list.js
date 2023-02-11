import React, {Fragment, useState} from 'react';
import Form from './form';

const List = () => {
    const [data, setData] = useState(["test"]);

    const addListItem = (item) => {
        // setData(data.concat(item));
        let arr = [...data];
        console.log(arr)
        const updated = arr.push(item)
        setData(updated);
        console.log(data);
    }
    return (
        <Fragment>
            {data.map((item, index) => {
                return <p key={index}>{item}</p>
            })}
            <Form addItem={addListItem}/>
        </Fragment>
    );

}
export default List;
