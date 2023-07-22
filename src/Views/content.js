import React, {Suspense} from 'react';
import {Navigate, Route, Routes} from 'react-router-dom';
import {routes} from './routes';

const Content = () => {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <Routes>
                {routes.map(route => {
                    return route.component ? (
                        <Route
                            key={route.path}
                            path={`/${route.path}`}
                            element={<route.component/>}/>
                    ) : null
                })}
                <Route path="*" element={<div>No page found</div>}/>
                <Route path="/" element={<Navigate replace to='/basic'/>}/>
            </Routes>
        </Suspense>
    );

}
export default Content;
