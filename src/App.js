import Counter from './Features/useCounter/counter';
import AxoisAPI from './Features/useAxios/axoisAPI';
import {Fragment} from 'react';
import StatesUpdate from './Features/state_stateless/statesUpdate';

const App = () => {
    const getDataHandler = (data) => {
        console.log(data)
    }

    return (
        <Fragment>
            {/*// Redux*/}
            {/*<h3>Redux C</h3>*/}

            {/*// Custom Hooks*/}
            {/*<h3>Custom Hooks - Counter</h3>*/}
            {/*<Counter/>*/}

            // Custom Hooks - API
            <h3>Custom Hooks - API</h3>
            <AxoisAPI/>

            {/*// State vs Stateless*/}
            {/*<h3> State vs Stateless</h3>*/}
            {/*<StatesUpdate />*/}


        </Fragment>
    )

}
export default App;
