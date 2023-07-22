import React from 'react';
import {Formik, Field, ErrorMessage} from 'formik';
import * as Yup from 'yup';

const MyForm = () => {
    const initialValues = {
        firstName: '',
        lastName: '',
        email: '',
    };

    const validationSchema = Yup.object({
        firstName: Yup.string().required('First Name is required'),
        lastName: Yup.string().required('Last Name is required'),
        email: Yup.string().email('Invalid email address').required('Email is required'),
    });

    const handleSubmit = (values) => {
        console.log('Form submitted:', values);
    };

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
        >
            {(formik) => {
                console.log('formik', formik)

                return (
                    <form onSubmit={formik.handleSubmit}>
                        <div className='form-group'>
                            <label htmlFor='firstName'>First Name</label>
                            <Field type='text' name='firstName' id='firstName'/>
                            <ErrorMessage name='firstName' component='div' className='error'/>
                        </div>
                        <div className='form-group'>
                            <label htmlFor='lastName'>Last Name</label>
                            <Field type='text' name='lastName' id='lastName'/>
                            <ErrorMessage name='lastName' component='div' className='error'/>
                        </div>
                        <div className='form-group'>
                            <label htmlFor='email'>Email</label>
                            <Field type='email' name='email' id='email'/>
                            <ErrorMessage name='email' component='div' className='error'/>
                        </div>

                        <button type='button' className='btn' onClick={() => {
                            formik.validateField('firstName');
                            formik.setFieldTouched('firstName');
                        }}>
                            Validate First Name
                        </button>
                        <button type='button' className='btn' onClick={() => {
                            formik.validateField('lastName');
                            formik.setFieldTouched('lastName');
                        }}>
                            Validate Last Name
                        </button>
                        <button type='button' className='btn' onClick={() => {
                            formik.validateField('email');
                            formik.setFieldTouched('email');
                        }}>
                            Validate Email
                        </button>

                        <button className='btn' onClick={() => {
                            formik.validateForm();
                            formik.setTouched({
                                firstName: true,
                                email: true
                            })
                        }}>Validate All</button>

                        <button className='btn' type='submit'>Submit</button>
                    </form>
                )
            }}
        </Formik>
    )
        ;
};

export default MyForm;
