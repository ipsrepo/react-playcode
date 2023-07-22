import React from 'react';
import Input from './controls/input';
import Textarea from './controls/textarea';
import Select from './controls/select';
import Radio from './controls/radio';
import CheckBox from './controls/checkbox';
import Dater from '../component/datepicker';

const FormikControl = ({control, ...rest}) => {
    switch (control){
        case 'input':
            return <Input {...rest}/>
        case 'textarea':
            return <Textarea {...rest}/>
        case'select':
            return <Select {...rest}/>
        case 'radio':
            return <Radio {...rest}/>
        case 'checkbox':
            return <CheckBox {...rest}/>
        case 'date':
            return <Dater {...rest}/>
        default:
            return;
    }

}
export default FormikControl;
