import {lazy} from 'react';

const Basic = lazy(() => import('../component/youtubeForm'));
const FieldValidation = lazy(() => import('../component/myForm'));
const FormContainer = lazy(() => import('../UI-Component/formikContainer'));
const Register = lazy(() => import('../component/register'));
const Login = lazy(() => import('../component/login'));
export const routes = [
    {
        name: 'Basic',
        path: '/basic',
        component: Basic
    },
    {
        name: 'Login',
        path: '/login',
        component: Login
    },
    {
        name: 'Register',
        path: '/register',
        component: Register
    },
    {
        name: 'FieldValidation',
        path: '/fieldValidation',
        component: FieldValidation
    },
    {
        name: 'FormContainer',
        path: '/formContainer',
        component: FormContainer
    }
]
