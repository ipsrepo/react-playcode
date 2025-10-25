import React, {useEffect} from 'react';

const Student = () => {

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch('https://jsonplaceholder.typicode.com/users', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                    }

                });
            } catch (err) {
                console.error('======== Error ========');
                console.error(`Error ${err}`);
                console.error('========================');
            }
        }

        fetchData();
    })
    return (
        <></>
    );

}
export default React.memo(Student);
