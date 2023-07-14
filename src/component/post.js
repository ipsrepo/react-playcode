import React, {Fragment, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {fetchPosts} from '../redux/postAction';

const Post = () => {
    const dispatcher = useDispatch();
    const {items, isLoading, error} = useSelector(state => state)


    useEffect(() => {
        dispatcher(fetchPosts());
    }, [dispatcher]);

    const post = items.map((post, index) => {
        return <div key={index}>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
        </div>
    })


    return (
        <Fragment>
            <h1>Posts</h1>
            {isLoading ? <h2>Loading...</h2> : post}
            {!!error && <h2>{error}</h2>}
        </Fragment>);

}
export default Post;
