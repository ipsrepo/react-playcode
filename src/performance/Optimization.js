import React, {useCallback, useMemo, useState} from 'react';
import Title from './title';
import Count from './count';
import Button from './Button';
import './opt.css';

const Optimization = () => {
    const [age, setAge] = useState(20);
    const [salary, setSalary] = useState(8000);

    const incrementAge = useCallback(() => {
        setAge(age + 1);
    }, [age]);
    const incrementSalary = useCallback(() => {
        setSalary(salary + 1000);
    }, [salary]);

    const isEven = useMemo(() => {
        console.log('isEven called');
        let i = 0;
        while (i < 1000000000) {
            i++;
        }
        return age % 2 === 0;
    }, [age])

    return (
        <>
            <Title/>
            <div className="flex-container">
                <div>
                    <Count text='Age' count={age}/>

                    <Button handleClick={incrementAge} text='Increment Age'/>
                    <p>{isEven ? 'Even' : 'Odd'}</p>
                </div>
                <div>
                    <Count text='Salary' count={salary}/>
                    <Button handleClick={incrementSalary} text='Increment Salary'/>
                </div>
            </div>
        </>
    );

}
export default Optimization;
