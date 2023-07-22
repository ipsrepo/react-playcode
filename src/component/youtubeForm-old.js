import React from 'react';
import {useFormik} from 'formik';
import * as Yup from 'yup';

const YoutubeFormOld = () => {

    const initialValues = {
        name: '', email: '', channel: ''
    };

    const onSubmit = (values) => {
        console.log('Form values', values);
        formik.resetForm();
    }

    const validate = (values) => {
        const errors = {};
        if (!values.name) {
            errors.name = 'Required';
        }
        if (!values.email) {
            errors.email = 'Required';
        } else if (!/^[A-Z0-9._%+-]+@[A-Z0]+\.[A-Z]{2,4}$/i.test(values.email)) {
            errors.email = 'Invalid email address';
        }
        if (!values.channel) {
            errors.channel = 'Required';
        }
        console.log('errors', errors)
        return errors;
    }

    const validationSchema = Yup.object({
        name: Yup.string().required('Please fill name'),
        email: Yup.string().required('Please fill email').email('Invalid email address'),
        channel: Yup.string().required('Please fill channel')
    });

    const formik = useFormik({
        initialValues,
        onSubmit,
        // validate,
        validationSchema
    });

    // console.log('form values', formik.values)
    console.log('visted fields', formik.touched)

    return (<div className='forms'>
        <h2>Forms for {formik.values.name}</h2>
        <form onSubmit={formik.handleSubmit}>
            <label htmlFor='name'>Name</label>
            <input type='text' name='name' id='name'
                {...formik.getFieldProps('name')}/>
            {!!formik.errors.name && formik.touched.name && <p className='error-message'>{formik.errors.name}</p>}

            <label htmlFor='email'>Email</label>
            <input type='text' name='email' id='email'
                {...formik.getFieldProps('email')}/>
            {!!formik.errors.email && formik.touched.email && <p className='error-message'>{formik.errors.email}</p>}

            <label htmlFor='channel'>Channel</label>
            <input type='text' name='channel' id='channel'
                   {...formik.getFieldProps('channel')}/>
            {!!formik.errors.channel && formik.touched.channel && <p className='error-message'>{formik.errors.channel}</p>}

           <p> {
               formik.isValid
           }</p>

            <button type='submit'>Submit</button>
        </form>
    </div>);
}
export default YoutubeFormOld;
