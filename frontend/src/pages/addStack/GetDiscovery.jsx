import { useState,useEffect } from "react";

function GetDiscovery () {
    const [discovery,setDiscovery] = useState([])

    const userId = 1   // this is just an example till we receive these parameter as props
    const tripId = 1

    useEffect(()=> {
        const getData = async () => {
            try {
                const response = await fetch(`http://localhost:3000/board_items/${userId}/${tripId}`);
                const data = await response.json();
                if (!response.ok) {
                    throw new Error (
                        data.message || "Fetching data failed"
                        // data.message is the message from get api in server.js 
                        // ("Data retrieved successfully" or "Attempt to retrieve data failed")
                    )};
                setDiscovery(data.data)  // see line 39 in server.js 
                console.log(discovery)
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
                    <div key={el.item_id}>
                        <p>{el.trip_id}</p>
                        <p>{el.user_id}</p>
                        <p>{el.category}</p>
                        <p>{el.title}</p>
                        <p>{el.description}</p>
                        <p>{el.source_url}</p>
                        <p>{el.media_url}</p>
                    </div>
                ))
            }
        </div>
    )
}

export default GetDiscovery;
