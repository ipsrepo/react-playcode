export default useInputState = (initialValue) => {
    const [value, setValue] = useState(initialValue);
    const [error, setError] = useState(false);


    const changeHandler = (e) => {
        const newValue = e.target.value;
        if(!isNaN(newValue)){
            setError(true)
        }
        setValue();
    }

    

    return [value, changeHandler, error];
}