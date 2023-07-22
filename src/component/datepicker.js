import React from 'react';
import {ErrorMessage, Field} from 'formik';
import Datepicker from 'react-datepicker'
import TextError from './textError';
import 'react-datepicker/dist/react-datepicker.css';

const Dater = ({name, label, ...rest}) => {
    return (
        <div className='form-group'>
            <label htmlFor={name}>{label}</label>
            <Field name={name}>
                {({form, field}) => {
                    const {setFieldValue} = form;
                    const {value} = field;

                    return (
                        <Datepicker id={name} {...rest} selected={value} onChange={(date) => setFieldValue(name, date)}/>
                    )
                }}
            </Field>
            <ErrorMessage name={name} component={TextError}/>
        </div>
    );

}
export default Dater;
