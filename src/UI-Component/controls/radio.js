import React from 'react';
import {ErrorMessage, Field} from 'formik';
import TextError from '../../component/textError';

const Radio = ({label, name, options, ...rest}) => {
    return (
        <div className='form-group'>
            <label>{label}</label>
            <Field name={name} {...rest}>
                {
                    ({field}) => {
                        console.log('Fields ', field);
                        return (
                            <div className='options-container'>
                                {
                                    options.map((option) => {
                                        return (
                                            <div className='options-group' key={option.key}>
                                                <input
                                                    type='radio'
                                                    id={option.value}
                                                    {...field}
                                                    {...rest}
                                                    value={option.value}
                                                    checked={field.value === option.value}
                                                />
                                                <label className='option-label' htmlFor={option.value}>{option.key}</label>
                                            </div>
                                        )
                                    })
                                }
                            </div>)
                    }
                }
            </Field>
            <ErrorMessage name={name} component={TextError}/>
        </div>
    );

}
export default Radio;
