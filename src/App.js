import React, {Fragment, useState} from 'react';
import Counter from './component/counter';
import Test from './test/test';
import Form from './Features/customHooks/form';

const App = () => {
    const getDataHandler = (data) => {
        console.log(data)
    }

    return (
        <>
            {/* <Form getData ={getDataHandler} /> */}
            <Form />
        </>
    )

}
export default App;
