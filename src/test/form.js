import { useRef } from "react";

const Form = ({ addItem }) => {
    const ref = useRef();

    const addHandler = (e) => {
        addItem(ref.current.value);
    };

    return (
        <div>
            <input ref={ref} type="text" />
            <button onClick={addHandler}>Add</button>
        </div>
    );
};

export default Form;
