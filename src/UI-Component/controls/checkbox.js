import React from 'react';
import {ErrorMessage, Field} from 'formik';
import TextError from '../../component/textError';

const CheckBox = ({label, name, options, ...rest}) => {
    return (
        <div className='form-group'>
            <label>{label}</label>
            <Field name={name}>
                {
                    ({field}) => {
                        return (
                            <div className='options-container'>
                                {options.map(option => {
                                    return (
                                        <div className='options-group' key={option.key}>
                                            <input type='checkbox'
                                                   className='option-box'
                                                   {...field}
                                                   {...rest}
                                                   id={option.value}
                                                   value={option.value}
                                                   checked={field.value.includes(option.value)}
                                            />
                                            <label htmlFor={option.value} className='option-label'>{option.key}</label>
                                        </div>
                                    )
                                })}
                            </div>
                        )
                    }
                }
            </Field>
            <ErrorMessage name={name} component={TextError}/>
        </div>
    );
}
export default CheckBox;
