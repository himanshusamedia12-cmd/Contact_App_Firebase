import { useState } from "react";
import styles from "./Popup.module.css"
import { collection, doc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase";
const Popup = ({Id,setId,Contacts}) =>{

      const ContactData =  Contacts.find((item)=> item.id === Id);
  console.log(ContactData); 
  
  const [UpName,setUpName]=useState(ContactData.name);
  const [UpPhone,setUpPhone] = useState(ContactData.Phone);
  const [UpEmail,setUpEmail] = useState(ContactData.email);
  const [UpGroup,setUpGroup] = useState(ContactData.group);


  const UpdateContact = async (Id,UpName,UpPhone,UpEmail,UpGroup) =>{
    const ContactRef = doc(db,"Contacts",Id);
   await updateDoc(ContactRef,{
       name:UpName,
       Phone:UpPhone,
       email:UpEmail,
       group:UpGroup,
   })
  }
  


    return(<div className={styles.Popup}>
    
        <div className={styles.Heading} ><span className={styles.Edit}>Edit Contact</span> 
        <button className={styles.Cross}
        onClick={()=>{
            setId("");
        }}
        
        >X</button>
        </div>
          
           <form onSubmit={(e) => {
          
          
                          e.preventDefault();
                          if (UpPhone.length !== 10) {
                              alert("Not valid Phone Number")
                              return;
                          }
                        //   AddContact(Name, Phone, Email, Group);
                          setUpName("");
                          setUpPhone("");
                          setUpEmail("");
                          setUpGroup("");
                      }}
                      >
          
                          <div className={styles.inputcontainer}>
                              <label>Name</label>
                              <input type="text"
                                  value={UpName}
                                  onChange={(e) => {
                                      setUpName(e.target.value);
                                  }}
          
                              />
                          </div>
          
                          <div className={styles.inputcontainer}>
                              <label>Phone</label>
                              <input type="number" min="0" step="1"
                                  value={UpPhone}
                                  onChange={(e) => {
                                      setUpPhone(e.target.value);
                                  }}
                              />
                          </div>
          
                          <div className={styles.inputcontainer}>
                              <label>Emain</label>
                              <input type="email"
                                  value={UpEmail}
                                  onChange={(e) => {
                                      setUpEmail(e.target.value);
                                  }}
                              />
                          </div>
          
                          <div className={styles.inputcontainer}>
                              <label>Group</label>
                              <select id="Group"
                                  value={UpGroup}
                                  onChange={(e) => {
                                      setUpGroup(e.target.value);
                                  }}
                              >
                                  <option value="friend">Friend</option>
                                  <option value="family">Family</option>
                                  <option value="work">Work</option>
                              </select>
                          </div>
          
          
                          <button type="submit" className={styles.SaveButton}
                          onClick={()=>{UpdateContact(Id,UpName,UpPhone,UpEmail,UpGroup)}}
          
          
                          >Save Contact</button>
                      </form>
          
                      
        
        </div>)
}
export default Popup