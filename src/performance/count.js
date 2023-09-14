import React from 'react';

const Count = ({text, count}) => {
    console.log(`Rendering ${text} with ${count}`)
    return (
        <div className='count'>{text} - {count}</div>
    );

}
export default React.memo(Count);
