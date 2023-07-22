import './app.css';

import {BrowserRouter as Router} from 'react-router-dom';
import Header from './Views/header';
import Content from './Views/content';

const App = () => {


    return (
        <Router>
            <Header/>
            <Content />
        </Router>
    )

}
export default App;
