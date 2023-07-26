import Cake from './features/cake/cake';
import IceCream from './features/iceCream/iceCream';
import Users from './features/user/users';
import Post from './features/post/post';
import {Fragment} from 'react';

const App = () => {
    return (
        <Fragment>
            <section>
                <Cake/>
                <IceCream/>
            </section>
            <section>
                <Users/>
                <Post/>
            </section>

        </Fragment>
    )

}
export default App;
