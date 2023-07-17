import React from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {fetchUsersThunk} from './userSlice';

const Users = () => {
    const {isLoading, users, error} = useSelector(state => state.user);
    const dispatcher = useDispatch();

    const usersData = !!users && users.map((user) => (
        <div className='userData' key={users.id}>
            <h5>{user.name}</h5>
            <p>{user.email}</p>
        </div>
    ))


    return (
        <div>
            <h2>List of users</h2>
            <button onClick={()=> dispatcher(fetchUsersThunk())}>
                {isLoading ? 'Fetching...' : 'Fetch users'}
            </button>
            {!!error && <p className='error'>{error}</p>}
            {usersData}
        </div>
    );

}
export default Users;
