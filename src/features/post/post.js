import React from 'react';
import {useDispatch, useSelector} from 'react-redux';

const Post = () => {
    const {posts, isLoading, error} = useSelector(state => state.post);
    const dispatcher = useDispatch();

    const postData = !!posts && posts.map(post=>(
        <div className='userData' key={post.id}>
            <h5>{post.id}</h5>
            <p>{post.title}</p>
        </div>
    ))


    return (
        <div>
            <h2>List of Posts</h2>
            <button onClick={()=> dispatcher({
                type: 'post/fetchPosts'
            })}>
                {isLoading ? 'Fetching...' : 'Fetch Posts'}
            </button>
            {!!error && <p className='error'>{error}</p>}
            {postData}
        </div>
    );

}
export default Post;
