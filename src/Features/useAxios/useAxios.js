import {useCallback, useEffect, useState} from 'react';
import axios from 'axios';

const API_KEY = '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';
const ROOT_URL = `https://api.openai.com/v1/engines/davinci-codex/completions`;

const UseAxios = () => {

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);


    const fetchAnswer = useCallback(async (addResponse) => {
        setLoading(true);
        try {
            const res = await axios.post(ROOT_URL, {
                prompt: 'How to map in javascript?',
                max_tokens: 100
            }, {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${API_KEY}`
                }
            })

            // console.log(res.data.choices[0])

            setLoading(false);
            addResponse(res.data.choices[0]);

        } catch (err) {
            console.error('======== Error ========');
            setError(err || 'Something went wrong');
            console.error(`Error ${err}`);
            console.error('========================');
        }
    },[])


    return {fetchAnswer, loading, error};
}

export default UseAxios
