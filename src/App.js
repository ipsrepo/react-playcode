import {Fragment} from 'react';
import Cake from './features/cake/cake';
import IceCream from './features/iceCream/iceCream';
import Users from './features/user/users';

const App = () => {
    return (
        <section>
            <Cake/>
            <IceCream/>
            <Users/>
        </section>
    )

}
export default App;
