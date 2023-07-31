import {Fragment, useEffect, useState} from 'react';

const Skills = (props) => {

    const [isLogin, setIsLogin] = useState(false);

    useEffect(() => {
        setTimeout(() => {
            setIsLogin(true)
        }, 2000);
    }, [])
    return (
        <Fragment>
            <ul>
                {props.skills.map(skill => <li key={skill}>{skill}</li>)}
            </ul>
            {isLogin ?
                <button>Start Learning</button> :
                <button onClick={() => setIsLogin(true)}>Login</button>
            }
        </Fragment>
    );

}
export default Skills;
