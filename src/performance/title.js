import React from 'react';

const Title = () => {
    console.log('Title Rendered');
    return (
        <h1> Performance Optimization</h1>
    );

}
export default React.memo(Title);
