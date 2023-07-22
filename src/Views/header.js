import React from 'react';
import {NavLink} from 'react-router-dom';
import {routes} from './routes';

const Header = () => {
    return (
        <header>
            <nav>
                {routes.map((route, index) => {
                    return <NavLink to={route.path} key={route.path}>{route.name}</NavLink>
                })}

            </nav>
        </header>
    );

}
export default Header;
