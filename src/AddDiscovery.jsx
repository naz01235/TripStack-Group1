import {useState} from "react";

function AddDiscovery () {
    const [discovery, setDiscovery] = useState({   //set the initial state of input to empty
        linked: "",
        title:"",
        description:"",
        note:""
    });

    const [photos,setPhotos] = useState(null);   // this is for the photos upload

    const handleSubmit = async (e) => {          
        e.preventDefault();
        const discoveryData = {
            ...discovery,
            photos :[]
        }
        try {   // Post request to database
            const res = await fetch ("http://localhost:3000/discovery", {
                method :"POST",
                headers : {
                    "Content-Type":"application/json",
                },
                body : JSON.stringify(discoveryData),
                });
            const data = await res.json();
            if (!res.ok) {
            throw new Error(data.message || "Save discovery unsuccessful");
        }

        console.log("You successfully saved this discovery:", data);
        } catch(error) {
            console.error(error.message);
        }
        // console.log({...discovery,photos})
    };

    const handleChange = (e) => {
        const {name,value} = e.target
        setDiscovery ((prev)=> ({
            ...prev,
            [name]:value
        }))
    }

return (
    <form onSubmit={handleSubmit}>
        <label htmlFor="linked">Link</label>
        <input 
            type="url" 
            id="linked" 
            name="linked" 
            value={discovery.linked} 
            onChange={handleChange} 
            required
        />
        <label htmlFor="photo">Photo</label>
        <input 
            type="file" 
            id="photo" 
            name="photo" 
            accept="image/*"
            onChange={(e)=> setPhotos(e.target.files[0]??null)} 
            // required
        />

        {/* {photos && (
            <img
            src={URL.createObjectURL(photos)}
            alt="Photo preview"
            width="200"
            />
        )} */}

        <label htmlFor="title">Title</label>
        <input 
            type="text" 
            id="title" 
            name="title" 
            value={discovery.title} 
            onChange={handleChange} 
            required
        />
        <label htmlFor="description">Description</label>
        <input 
            type="text" 
            id="desription" 
            name ="description" 
            value={discovery.description} 
            onChange={handleChange} 
            required
        />
        <label htmlFor="note">Add text note</label>
        <input 
            type="text" 
            id="note" 
            name="note" 
            value={discovery.note} 
            onChange={handleChange}
            required
        />
        <button type="submit">Submit</button>
    </form>
    
)
}

export default AddDiscovery