import React from 'react';
import useInputState from './useInputState';

const Form = (props) => {
    const [name, NameChange, resetName] = useInputState('');

    return(<div>
        <input type='text' value={name} onChange={NameChange} />


    </div>)
}

export default Form;