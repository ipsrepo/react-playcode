import React from 'react';
import * as Yup from 'yup';
import {Form, Formik} from 'formik';
import FormikControl from './formikControl';

const FormikContainer = () => {
    const initialValues = {
        email: 'test@test.com',
        queries: '',
        selectOption: '',
        radioOption: '',
        checkboxOption: [],
        birthDate: '',
    }

    const dropdownOptions = [
        {key: 'Select an option', value: ''},
        {key: 'Option 1', value: 'option1'},
        {key: 'Option 2', value: 'option2'},
        {key: 'Option 3', value: 'option3'}
    ]
    const radioOptions = [
        {key: 'Option 1', value: 'rOption1'},
        {key: 'Option 2', value: 'rOption2'},
        {key: 'Option 3', value: 'rOption3'}
    ]
    const checkboxOptions = [
        {key: 'Option 1', value: 'cOption1'},
        {key: 'Option 2', value: 'cOption2'},
        {key: 'Option 3', value: 'cOption3'}
    ]

    const validationSchema = Yup.object({
        email: Yup.string().required('Email is required'),
        queries: Yup.string().required('Queries is required'),
        selectOption: Yup.string().required('Required'),
        radioOption: Yup.string().required('Required'),
        checkboxOption: Yup.array().required('Required'),
        birthDate: Yup.date().required('Required'),
    });
    const onSubmit = (values) => {
        console.log('Form values', values)
    }
    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={onSubmit}
        >
            {(formik) => {
                console.log('formik', formik);
                return (
                    <Form>
                        <FormikControl
                            control='input'
                            type='email'
                            name='email'
                            label='Email'
                        />
                        <FormikControl
                            control='textarea'
                            name='queries'
                            label='Queries'
                            rows={5}
                        />
                        <FormikControl
                            control='select'
                            label='Select a topic'
                            name='selectOption'
                            options={dropdownOptions}
                        />
                        <FormikControl
                            control='radio'
                            label='Radio topic'
                            name='radioOption'
                            options={radioOptions}
                        />

                        <FormikControl
                            control='checkbox'
                            label='Checkbox topic'
                            name='checkboxOption'
                            options={checkboxOptions}
                        />

                        <FormikControl
                            control='date'
                            name='birthDate'
                            label='Select the date'
                        />
                        <button type="submit" className='btn btn-primary'>Submit</button>
                    </Form>)
            }}
        </Formik>
    );

}
export default FormikContainer;
