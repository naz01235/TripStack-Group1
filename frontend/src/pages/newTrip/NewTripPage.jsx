import React, {useState} from 'react';
import Button from "../../components/button/Button.jsx";
import DateBox from "../../components/dateBox/dateBox";
import InputBox from "../../components/inputBox/inputBox";
import TextArea from "../../components/textArea/textArea";
import styles from "./NewTripPage.module.css"

export default function NewTripPage() {

  const [newTrip,setNewTrip] = useState({
    destination_name:"",
    start_date: "",
    end_date: "",
    description_text: ""
  });

  const handleSubmit = async (e) => {          
        e.preventDefault();
        // check if end date is before start date
        if (newTrip.end_date <= newTrip.start_date) {
          alert("End date must be after start date");
          return;
        }
        try {   // Post request to database
            const res = await fetch ("http://localhost:3000/newtrip", {
                method :"POST",
                headers : {
                    "Content-Type":"application/json",
                },
                body : JSON.stringify(newTrip),
                });
            const data = await res.json();
            if (!res.ok) {
            throw new Error(data.message || "Save new trip unsuccessful");
        }

        console.log("You successfully saved a new trip:", data);
        // cleaning form after submission
        setNewTrip({
          destination_name: "",
          start_date: "",
          end_date: "",
          description_text: "",
        });
        
        } catch(error) {
            console.error(error.message);
        }
    };

  const handleChange = (e)=> {
    const {name,value} = e.target
        setNewTrip ((prev)=> ({
            ...prev,
            [name]:value
        }))
  }  

  return (
  <form  className={styles.container} onSubmit={handleSubmit}>
    <div className="header">
      <h2>New Trip</h2>
    </div>  
        <div className={styles.containerGroup}>
          {/* destination field */}
          <InputBox
              label="Destianation"
              id="destination_name"
              name="destination_name"
              value={newTrip.destination_name}
              onChange={handleChange}
              placeholder="Your new destination"
              maxLength={20}
              required
          />
        </div>
        <div className={styles.containerGroup}>
          {/* start date field */}
          <DateBox
            label="From Date"
            id="start_date"
            name="start_date"
            value={newTrip.start_date}
            onChange={handleChange}
            required
          />
        </div>
        <div className={styles.containerGroup}>
          {/* end date field */}
          <DateBox
            label="To Date"
            id="end_date"
            name="end_date"
            value={newTrip.end_date}
            onChange={handleChange}
            min={newTrip.start_date}
            required
          />
        </div>
        <div className={styles.containerGroup}>
          {/* description field */}
          <TextArea
            label="Description for your next trip"
            id="description_text"
            name="description_text"
            value={newTrip.description_text}
            onChange={handleChange}
            placeholder="Insert your description here..."
          />
        </div>
        <div>
          <Button type="submit">Create Trip</Button>
        </div>
      </form>
  );
}

