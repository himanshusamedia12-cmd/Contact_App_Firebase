import styles from "./MainContact.module.css"
import { useState, useEffect } from "react";
import { db } from "../../firebase"; // Adjust path if needed (e.g., "./config/firebase")
import {collection, addDoc, doc, deleteDoc} from "firebase/firestore";
import ContactList from "./Component/ContactList";


const MainContain = () => {
   
    const [Name, setName] = useState("");
    const [Phone, setPhone] = useState("");
    const [Email, setEmail] = useState("");
    const [Group, setGroup] = useState("friend");

    const AddContact = async (Name, Phone, Email, Group) => {
        try {
            const contactRef = collection(db, "Contacts");

            await addDoc(contactRef, {
                name: Name,
                Phone: Phone,
                email: Email,
                group: Group,
            })

        }
        catch (error) {
            console.log("Error adding contact:", error);
        }


    }

    return (<div className={styles.MainContain}>
 
 
 {/*............................................ Add Contacts ....................................................... */}
 

        <div id="#Contact" className={styles.AddContact}>
            <h4>Add contact</h4>
            <form onSubmit={(e) => {


                e.preventDefault();
            
                if (Phone.length !== 10) {
                    alert("Not valid Phone Number")
                    return;
                }
                AddContact(Name, Phone, Email, Group);
                setName("");
                setPhone("");
                setEmail("");
                setGroup("friend");
            }}
            >

                <div className={styles.inputcontainer}>
                    <label>Name</label>
                    <input type="text"
                        value={Name}
                        onChange={(e) => {
                            setName(e.target.value);
                        }}

                    />
                </div>

                <div className={styles.inputcontainer}>
                    <label>Phone</label>
                    <input type="number" min="0" step="1"
                        value={Phone}
                        onChange={(e) => {
                            setPhone(e.target.value);
                        }}
                    />
                </div>

                <div className={styles.inputcontainer}>
                    <label>Emain</label>
                    <input type="email"
                        value={Email}
                        onChange={(e) => {
                            setEmail(e.target.value);
                        }}
                    />
                </div>

                <div className={styles.inputcontainer}>
                    <label>Group</label>
                    <select id="Group"
                        value={Group}
                        onChange={(e) => {
                            setGroup(e.target.value);
                        }}
                
                    >
                        <option value="Friend">Friend</option>
                        <option value="Family">Family</option>
                        <option value="Work">Work</option>
                    </select>
                </div>


                <button type="submit" className={styles.SaveButton} >Save Contact</button>

            </form>
        </div>


{/*............................................ContactList............................................ */}
        <ContactList/>
    

    </div>)
}

export default MainContain