import React from 'react';

const Button = ({handleClick, text}) => {
    console.log('Rendering Button - ', text)
    return (
        <button onClick={handleClick}>{text}</button>
    );

}
export default React.memo(Button);
