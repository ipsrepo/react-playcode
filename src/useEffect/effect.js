import React, {useEffect, useState} from 'react';

const Effect = () => {
    const [data, setData] = useState([]);

    useEffect(async () => {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!res.ok) {
            throw new Error('Unable to fetch')
        }
        setData(await res.json())

    }, [])

    const tableData = data.length > 0 && data.map(d => {
        return (
            <tr key={d.id}>
                <td>{d.title}</td>
                <td>{d.body}</td>

            </tr>
        )
    })

    return (
        <>
            <table>
                <thead>
                <tr>
                    <td>Title</td>
                    <td>Body</td>
                </tr>
                </thead>
                <tbody>

                {tableData}
                </tbody>


            </table>
        </>
    )
}
export default React.memo(Effect);
