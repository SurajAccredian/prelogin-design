import React, { useState, useEffect } from 'react';

function MyForm() {
    const [sessionData, setSessionData] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        async function fetchData() {
            setIsLoading(true);
            try {
                const response = await fetch('https://www.insaid.co/wp-json/wp/v2/session');
                const data = await response.json();
                setSessionData(data);
                setIsLoading(false);
            } catch (error) {
                //console.log(error);
            }
        }
        fetchData();
    }, []);

    if (isLoading) {
        return <p>Loading...</p>;
    }

    return (
        <div>
            <form>
                <label>
                    Session Data:
                    <input type="text" value={JSON.stringify(sessionData)} readOnly />
                </label>
            </form>
        </div>
    );
}

export default MyForm;