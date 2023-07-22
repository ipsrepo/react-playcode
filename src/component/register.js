import React from 'react';
import * as Yup from 'yup';
import {Form, Formik} from 'formik';
import FormikControl from '../UI-Component/formikControl';

const Register = () => {
    const initialValues = {
        email: '',
        password: '',
        confirmPassword: '',
        modeOfContact: '',
        phone: '',
    }

    const options = [
        {
            key: 'Email',
            value: 'emailmoc'
        },
        {
            key: 'Phone',
            value: 'phonemoc'
        }
    ]

    const validationSchema = Yup.object({
        email: Yup.string().required('Please enter your email').email().required('Please enter a valid email'),
        password: Yup.string().required('Please enter your password'),
        confirmPassword: Yup.string().oneOf([Yup.ref('password'), null], 'Passwords must match').required('Please confirm your password'),
        modeOfContact: Yup.string().required('Please select your mode of contact'),
        phone: Yup.string().when('modeOfContact', {
            is: 'phonemoc',
            then: Yup.string().required('Please enter your phone number'),
        })
    });

    const onSubmit = (values) => {
        console.log('Form submitted: ', values);
    }

    return (
        <div className='container'>
            <h1>Register</h1>
            <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={onSubmit}
            >
                {(formik) => {
                    console.log('Formik ', formik)
                    return (
                        <Form>
                            <FormikControl
                                control='input'
                                name='email'
                                label='Your Email'
                                type='email'
                            />
                            <FormikControl
                                control='input'
                                name='password'
                                label='Your Password'
                                type='password'
                            />
                            <FormikControl
                                control='input'
                                name='confirmPassword'
                                label='Confirm Password'
                                type='password'
                            />
                            <FormikControl
                                control='radio'
                                name='modeOfContact'
                                label='Mode of Contact'
                                options={options}
                            />
                            <FormikControl
                                control='input'
                                name='phone'
                                label='Phone Number'
                                type='text'
                            />

                            <button className='btn btn-primary'
                                    type='submit'
                                    disabled={formik.isSubmitting || !formik.isValid}
                            >Register
                            </button>
                        </Form>
                    )
                }}
            </Formik>
        </div>
    );

}
export default Register;
