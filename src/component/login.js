import React from 'react';
import * as Yup from 'yup';
import {Form, Formik} from 'formik';
import FormikControl from '../UI-Component/formikControl';

const Login = () => {
    const initialValues = {
        email: '',
        password: ''
    }
    const validationSchema = Yup.object({
        email: Yup.string().required('Please enter your email').email().required('Please enter a valid email'),
        password: Yup.string().required('Please enter your password')
    });

    const onSubmit = (values) => {
        console.log('Form submitted: ', values);
    }

    return (
        <div className='container'>
            <h1>Login</h1>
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

                            <button className='btn btn-primary'
                                    type='submit'
                                    disabled={formik.isSubmitting || !formik.isValid}
                            >Login</button>
                        </Form>
                    )
                }}
            </Formik>
        </div>
    );

}
export default Login;
