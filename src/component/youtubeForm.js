import React, {Fragment, useState} from 'react';
import {ErrorMessage, FastField, Field, FieldArray, Form, Formik} from 'formik';
import * as Yup from 'yup';
import TextError from './textError';


const initialValues = {
    name: 'Prakash',
    email: '',
    channel: '',
    comments: '',
    address: '',
    social: {
        facebook: '',
        instagram: ''
    },
    phoneNumber: ['', ''],
    skills: ['']
}

const savedValues = {
    name: 'Prakash Thangaraj',
    email: 'prakash@gmail.com',
    channel: 'Prakash',
    comments: 'I love Prakash',
    address: '123 baker Street',
    social: {
        facebook: 'https://www.facebook.com/prakash',
        instagram: 'https://www.instagram.com/prakash'
    },
    phoneNumber: ['', ''],
    skills: ['React', 'Javascript', 'Angular']

}



const validationSchema = Yup.object({
    name: Yup.string().required('Name is required'),
    email: Yup.string().required('Email is required').email('Please enter a valid email'),
    channel: Yup.string().required('Channel is required'),
    address: Yup.string().required('Address is required')
})

const validateComments = (commentText) => {
    let error;
    if (!commentText) {
        error = 'Comment is required';
    } else if (commentText.length < 10) {
        error = 'Comment must be at least 10 characters';
    }

    return error;
}


const YoutubeForm = () => {

    const [formValues, setFormValues] = useState(null);

    const onSubmit = (values, onSubmitProps) => {
        console.log('Form values', values);
        console.log("OnSubmit props", onSubmitProps);
        onSubmitProps.setSubmitting(false);
        !!formValues && setFormValues(null)
        onSubmitProps.resetForm();
    }

    return (
        <Formik
            initialValues={formValues || initialValues}
            validationSchema={validationSchema}
            onSubmit={onSubmit}
            enableReinitialize
            // validateOnMount
        >
            {(formik) => {
                console.log('Formik props', formik)
                return (
                    <div className='forms'>
                        <Form>
                            <div className='form-group'>
                                <label htmlFor='name'>Name</label>
                                <Field type='text' name='name' id='name'/>
                                <ErrorMessage name='name' component={TextError}/>
                            </div>
                            <div className='form-group'>
                                <label htmlFor='email'>Email</label>
                                <Field type='email' name='email' id='email'/>
                                <ErrorMessage name='email'>
                                    {
                                        (message) => {
                                            return (
                                                <span className='error-message'>{message}</span>
                                            )
                                        }
                                    }
                                </ErrorMessage>
                            </div>
                            <div className='form-group'>
                                <label htmlFor='channel'>Channel</label>
                                <Field type='text' name='channel' id='channel'/>
                                <ErrorMessage name='channel' component={TextError}/>
                            </div>
                            <div className='form-group'>
                                <label htmlFor='comments'>Comments</label>
                                <Field as='textarea' name='comments' id='comments' validate={validateComments}/>
                                <ErrorMessage name='comments' component={TextError}/>
                            </div>
                            <div className='form-group'>
                                <label htmlFor='address'>Address</label>
                                <FastField name='address'>
                                    {(props) => {
                                        // console.log('Form rendered', props);
                                        const {field, form, meta} = props;
                                        return (
                                            <div>
                                                <input type='text' {...field} />
                                                {meta.touched && meta.error &&
                                                    <span className='error-message'>{meta.error}</span>}
                                            </div>)

                                    }}</FastField>
                            </div>
                            <div className='form-group'>
                                <label htmlFor='facebook'>Facebook</label>
                                <Field type='text' name='social.facebook' id='facebook'/>
                            </div>
                            <div className='form-group'>
                                <label htmlFor='instagram'>Instagram</label>
                                <Field type='text' name='social.instagram' id='instagram'/>
                            </div>
                            <div className='form-group'>
                                <label htmlFor='primaryPh'>Primary phone number</label>
                                <Field type='text' name='phoneNumber[0]' id='primaryPh'/>
                                <ErrorMessage name='phoneNumber' component={TextError}/>
                            </div>
                            <div className='form-group'>
                                <label htmlFor='secondaryPh'>Secondary phone number</label>
                                <Field type='text' name='phoneNumber[1]' id='secondaryPh'/>
                                <ErrorMessage name='phoneNumber' component={TextError}/>
                            </div>
                            <div className='form-group'>
                                <label htmlFor='skills'>Skills</label>
                                <FieldArray name='skills'>
                                    {
                                        (fieldArrayProps) => {
                                            // console.log('FieldArrayProps', fieldArrayProps);
                                            const {form, push, pop} = fieldArrayProps;
                                            const skills = form.values.skills;
                                            // console.log('Errors', form.errors);

                                            return (
                                                <Fragment>
                                                    {
                                                        skills.map((skill, index) => (
                                                            <div className='form-subgroup' key={index}>
                                                                <Field name={`skills[${index}]`}/>
                                                                {index > 0 && <button type='button'
                                                                                      onClick={() => pop()}>-</button>}

                                                                <button type='button' onClick={() => push(``)}>+
                                                                </button>
                                                            </div>
                                                        ))
                                                    }
                                                </Fragment>
                                            )
                                        }
                                    }
                                </FieldArray>
                            </div>

                            <div className='button-container'>

                                <div>
                                    <button className='btn btn-secondary'
                                            onClick={() => formik.validateField('comments')}
                                    >validate Comments
                                    </button>
                                    <button className='btn btn-secondary'
                                            onClick={() => formik.validateForm()}
                                    >validate All
                                    </button>
                                    <button className='btn btn-secondary'
                                            onClick={() => formik.setFieldTouched('comments')}>Set comments Touched
                                    </button>
                                    <button className='btn btn-secondary'
                                            onClick={() => formik.setTouched({
                                                name: true,
                                                email: true,
                                                channel: true,
                                                comments: true,
                                            })}> Set all touched
                                    </button>
                                </div>

                                <div>
                                    <button className='btn btn-secondary' type='reset'>Reset</button>
                                <button className='btn btn-primary'
                                        onClick={() => setFormValues(savedValues)}>Load Data</button>
                                <button type='submit' className='btn btn-primary'
                                        disabled={!formik.isValid && formik.isSubmitting}>Submit
                                </button>
                                </div>
                            </div>


                        </Form>
                    </div>
                )
            }}

        </Formik>
    );

}
export default YoutubeForm;
