import React, {useEffect, useState} from 'react';
import useAxios from './useAxios';

const AxoisAPI = () => {
    const { fetchAnswer, loading, error } = useAxios();
    const [data, setData] = useState([]);


    useEffect(() => {
        const loadData = res => {
            setData(res.text);
            console.log(res.text);
            const contentElement = document.getElementById('content');
            contentElement.innerHTML = res.text;
        }

        fetchAnswer(loadData)

    }, [fetchAnswer]);


    return (
        <>
            { loading && <p>Loading...</p>}
            {!!error && <p>{error}</p> }
            <p id='content'></p>
            {/*{data && data.map((post, index) => (*/}
            {/*    <p key={index}>{post.title}</p>*/}
            {/*))}*/}
        </>
    );

}
export default AxoisAPI;
