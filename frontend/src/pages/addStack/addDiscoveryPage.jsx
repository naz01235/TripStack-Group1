import {useState} from "react";

function AddDiscovery () {
    const [discovery, setDiscovery] = useState({   //set the initial state of input to empty
        trip_id: "",
        user_id: "",
        category:"",
        title:"",
        description:"",
        source_url:"",
        media_url:""
    });

    const handleSubmit = async (e) => {          
        e.preventDefault();
       
        try {   // Post request to database
            const res = await fetch ("http://localhost:3000/board_items", {
                method :"POST",
                headers : {
                    "Content-Type":"application/json",
                },
                body : JSON.stringify(discovery),
                });
            const data = await res.json();
            if (!res.ok) {
            throw new Error(data.message || "Save discovery unsuccessful");
        }

        console.log("You successfully saved this discovery:", data);
        // cleaning form after submission
        setDiscovery({
            trip_id: "",
            user_id: "",
            category: "",
            title: "",
            description: "",
            source_url: "",
            media_url: ""
        });
        } catch(error) {
            console.error(error.message);
        }
    };
    // handle the change enery time we tipe into a field 
    const handleChange = (e) => {
        const {name,value} = e.target
        setDiscovery ((prev)=> ({
            ...prev,
            [name]:value
        }))
    }

return (
    <form onSubmit={handleSubmit}>
        {/* trip id field */}
        <div>
        <label htmlFor="trip_id">Trip Id</label>
            <input 
                type="number" 
                id="trip_id" 
                name="trip_id" 
                value={discovery.trip_id} 
                onChange={handleChange} 
                required
            />
        </div>
        {/* user id field */}
        <div>
        <label htmlFor="user_id">User Id</label>
            <input 
                type="number" 
                id="user_id" 
                name="user_id" 
                value={discovery.user_id} 
                onChange={handleChange} 
                required
            />
        </div>
        {/* category field */}
        <div>
            <label htmlFor="category">Category</label>
            <select 
                id="category" 
                name="category" 
                value={discovery.category} 
                onChange={handleChange} 
                required
            >
                <option value= "Dining">Dining</option>
                <option value="Stay">Stay</option>
                <option value="Flight">Flight</option>
                <option value="Transport">Transport</option>
            </select>
        </div>
        {/* title field */}
        <div>
        <label htmlFor="title">Title</label>
            <input 
                type="text" 
                id="title" 
                name="title" 
                maxLength="200"
                value={discovery.title}
                onChange={handleChange}
                // required
            />
        </div>
        {/* description field */}
        <div>
        <label htmlFor="description">Description</label>
            <input 
                type="text" 
                id="description" 
                name ="description" 
                value={discovery.description} 
                onChange={handleChange} 
                // required
            />
        </div>
        {/* link field */}
        <div>
            <label htmlFor="source_url">Source URL</label>
            <input
            id="source_url"
            name="source_url"
            type="url"
            maxLength="2048"
            value={discovery.source_url}
            onChange={handleChange}
            //   required  
            />
        </div>
        {/* photos field */}
        <div>
            <label htmlFor="media_url">Media URL</label>
            <input
            id="media_url"
            name="media_url"
            type="url"
            maxLength="2048"
            value={discovery.media_url}
            onChange={handleChange}
            //   required
            />
        </div>
        <button type="submit">Submit</button>
    </form>
    
)
}

export default AddDiscovery
