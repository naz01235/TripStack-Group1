import { useState,useEffect } from "react";

function GetDiscovery () {
    const [discovery,setDiscovery] = useState([])

    useEffect(()=> {
        const getData = async () => {
            try {
                const response = await fetch("http://localhost:3000/discovery");
                const data = await response.json();
                if (!response.ok) {
                    throw new Error (
                        data.message || "Fetching data failed"
                        // data.message is the message from get api in server.js 
                        // ("Data retrieved successfully" or "Attempt to retrieve data failed")
                    )};
                setDiscovery(data.data)  // see line 39 in server.js 
            } catch(error) {
                console.error(error.message)
            }
            
        };
        getData()
    },[])

    return (
        <div>
            {
                discovery.map((el)=> (
                    <div key={el.id}>
                        <p>{el.linked}</p>
                    </div>
                ))
            }
        </div>
    )
}

export default GetDiscovery;