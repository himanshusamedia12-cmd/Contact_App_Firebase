import styles from "./ConatactList.module.css"
import { useState, useEffect } from "react";
import { db } from "../../../firebase"; // Adjust path if needed (e.g., "./config/firebase")
import {
    collection,
    addDoc,
    getDocs,
    onSnapshot,
    doc,
    updateDoc,
    deleteDoc
} from "firebase/firestore";
import Popup from "../../Popup/Popup";


const ContactList = () => {
    const [SearchTerm,setSearchTerm] = useState("");
    const[Id,setId] = useState("")
    const[Contacts,setContacts]=useState([])
    useEffect(() => {
        const contactRef = collection(db, "Contacts");
        const contactData = onSnapshot(contactRef, (snapshot) => {
            const List = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data()

            }));
            setContacts(List);

        })


        return () => contactData();
    }, [])

    // console.log(Contacts);
    //................................Deleat Contact......................................................

    const DeleatContact = async (id) =>{
           const ContactDoc = doc(db,"Contacts", id);
           await deleteDoc(ContactDoc);        
    };

   //..................................UpDate Contact.......................................................
   
//    const UpDateContact = async () =>{
//     const ContactDoc = doc(db,"Contacts" , id);
//     await updateDoc(ContactDoc,{
//         name:Name,
//         Phone:Phone,
//         email:email,
//         group:group,
//     });
//    };
    


    const getInitials = (fullName) => {
        if (!fullName) return "?";

        return fullName
            .trim()                 // Removes extra spaces at the start or end
            .split(/\s+/)           // Splits into words: ["Himanshu", "Samedia"]
            .slice(0, 2)            // Takes at most the first 2 words
            .map((word) => word[0]) // Grabs first letter of each: ["H", "S"]
            .join("")               // Joins them together: "HS"
            .toUpperCase();         // Ensures capital letters
    };


    //....................................Search Methord.....................

    const filterdContact = Contacts.filter((Contacts) =>{
        const query = SearchTerm.toLowerCase();
        const matchName = Contacts.name?.toLowerCase().includes(query);
        const matchNumber = Contacts.Phone?.toString().includes(query);

        return matchName || matchNumber;
    })

    return <>

   {Id ? <Popup Id={Id} setId={setId} Contacts ={Contacts}/>: "" }
    <div className={styles.Contactlist}>
           
        <input className={styles.Search} type="text" placeholder="Scear by Name or Phone Number" 
         value={SearchTerm}
         onChange={(e)=>{
            setSearchTerm(e.target.value);
         }}
        />
        <div className={styles.Contact}>
            { filterdContact.length > 0 ?
                 
                  filterdContact.map((Contacts) => {
                    return <div className={styles.ContactCard} key={Contacts.id}>
                        <div className={styles.DetalContaner}>
                            <div className={styles.NameLogo}>
                                {getInitials(Contacts.name)}
                            </div>
                            <div className={styles.ContactDetals}>
                                <div className={styles.NameGrop}>
                                    <p className={styles.Name}>{Contacts.name} </p><div className={styles.Grop}>{Contacts.group}</div>
                                </div>
                                <p><span className={styles.phoneNum}>+91 {Contacts.Phone}</span> <span className={styles.email}>{Contacts.email}</span>
                                </p>

                            </div>
                        </div>
                        <div className={styles.buttonContainer}>
                            <button className={styles.Edit}
                            onClick={()=> {
                                setId(Contacts.id);
                            }}
                            >Edit</button>
                            <button className={styles.Delete}
                               onClick={() => {DeleatContact(Contacts.id)}}
                            >Delete</button>

                        </div>

                    </div>

                }) 
                 
                 :
                 Contacts.map((Contacts) => {
                    return <div className={styles.ContactCard} key={Contacts.id}>
                        <div className={styles.DetalContaner}>
                            <div className={styles.NameLogo}>
                                {getInitials(Contacts.name)}
                            </div>
                            <div className={styles.ContactDetals}>
                                <div className={styles.NameGrop}>
                                    <p className={styles.Name}>{Contacts.name} </p><div className={styles.Grop}>{Contacts.group}</div>
                                </div>
                                <p><span className={styles.phoneNum}>+91 {Contacts.Phone}</span> <span className={styles.email}>{Contacts.email}</span>
                                </p>

                            </div>
                        </div>
                        <div className={styles.buttonContainer}>
                            <button className={styles.Edit}
                            onClick={()=> {
                                setId(Contacts.id);
                            }}
                            >Edit</button>
                            <button className={styles.Delete}
                               onClick={() => {DeleatContact(Contacts.id)}}
                            >Delete</button>

                        </div>

                    </div>

                })
            }

        </div>

    </div></>
}

export default ContactList