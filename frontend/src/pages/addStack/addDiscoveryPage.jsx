import React, {useState} from "react";
import styles from "./addDiscovery.module.css"
import InputBox from "../../components/inputBox/inputBox";
import TextArea from "../../components/textArea/textArea";
import Dropdown from "../../components/dropdown/dropDown";
import Button from "../../components/button/Button";

const categoryOptions = [
  { label: "Dining", value: "Dining" },
  { label: "Stay", value: "Stay" },
  { label: "Flight", value: "Flight" },
  { label: "Transport", value: "Transport" },
];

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
    <form className={styles.container} onSubmit={handleChange}>
        <div className={styles.header}>
            <h2>Create a Discovery</h2>
        </div>
         {/* trip id field */}   
        <div className={styles.containerGroup}>
            <InputBox
                label="Trip Id"
                type="number"
                id="trip_id"
                name="trip_id"
                value={discovery.trip_id}
                onChange={handleChange}
                placeholder="trip Id"
                maxLength={9}
                required
            />
        </div>
        
        {/* user id field */}
        <div  className={styles.containerGroup}>
            <InputBox
                label="User Id"
                type="number"
                id="user_id"
                name="user_id"
                value={discovery.user_id}
                onChange={handleChange}
                placeholder="user Id"
                maxLength={9}
                required
            />    
        </div>
        {/* category field */}
        <div  className={styles.containerGroup}>
            <Dropdown
                label="Category"
                id="category"
                name ="category"
                value={discovery.category}
                onChange={handleChange}
                options={categoryOptions}
                required
            />
        </div>
        {/* title field */}
        <div  className={styles.containerGroup}>
            <InputBox
                label="Title"
                type="text"
                id="title"
                name="title"
                value={discovery.title}
                onChange={handleChange}
                placeholder="Title..."
                maxLength={20}
                required
            />    
        </div>
        {/* description field */}
        <div  className={styles.containerGroup}>
            <TextArea
                label="Description"
                id="description"
                name="description"
                value={discovery.description}
                onChange={handleChange}
                placeholder="Insert description here..."
            />
        </div>

        {/* link field */}
        <div  className={styles.containerGroup}>
            <InputBox
                label="Source URL"
                type="url"
                id="source_url"
                name="source_url"
                value={discovery.source_url}
                onChange={handleChange}
                placeholder="Link..."
                maxLength={2048}
                required
            />    
        </div>
        {/* photos field */}
        <div  className={styles.containerGroup}>
            <InputBox
                label="Media URL"
                type="url"
                id="media_url"
                name="media_url"
                value={discovery.media_url}
                onChange={handleChange}
                placeholder="media url"
                maxLength={2048}
                required
            />    
        </div>
        <div className={styles.containerGroup}>
            <Button type="submit">Submit</Button>
        </div>
    </form>

    
)
}

export default AddDiscovery
