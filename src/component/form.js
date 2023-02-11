import React, {useState} from 'react';

const Form = (props) => {
    const [error, setError] = useState();
    const [inputNumber, setInputNumber] = useState();
    const [inputText, setInputText] = useState();

    const numberHandler = (val) => {
        setError('')
        if(val === NaN){
            setInputNumber('');
            setError('Please enter a valid number');
            return;
        } else{
            setInputNumber(val)
        }
        if(val > 10){
            setError('Maximum numbers');
        }
    }

    const textHandler = (val) => {
        if(val !== NaN){
            setInputText('');
            setError('Please enter a Text value');
            return;
        } else{
            setInputText(val)
        }
    }

    const submitHandler = (e) => {
        e.preventDefault();
        const data = {
            name : inputText,
            number: inputNumber
        }
        props.getData(data)
    }

    return (
        <form onSubmit={submitHandler}>
            Text <input type='text' value={inputText} onChange={e=> textHandler(e.target.value)} />
            Number <input type='number' value={inputNumber} onChange={e=> numberHandler(e.target.value)} />
            {error}
            <button type='submit'>Submit</button>

        </form>
    );

}
export default Form;
