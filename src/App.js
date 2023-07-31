import {Fragment} from 'react';
import Application from './application/application';
import Skills from './skills/skills';
import Counter from './counter/counter';
import HooksCounter from './hooks/counter';
import Button from './button/button';
import Users from './user/users';


const App = () => {
    const skillSets = ['HTML', 'CSS', 'Java', 'Javascript'];

    const buttonClickHandler = () => {
        console.log('Button called')
    }

    return (
        <Fragment>
            <h1>React App</h1>

            <h5>Users</h5>
            <Users/>
            <h5>Counter with hooks</h5>
            <HooksCounter/>

            <Counter/>
            <Application/>
            <Skills skills={skillSets}/>

            <h4>Mock functions</h4>
            <Button clickHandler={buttonClickHandler}/>
        </Fragment>
    )

}
export default App;
