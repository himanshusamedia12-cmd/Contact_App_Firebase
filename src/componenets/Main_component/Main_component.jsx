import { useState } from "react";
import styles from "./Main_component.module.css"
import Contect_US_image from "../../Images/Contect_US_image.png"
const Main_component = () => {

  const VIA_SUPPORT_CHAT = (e) => {

    e.preventDefault();

    alert("Support chat is currently unavailable.");

  }

  const VIA_CALL = (e) => {
    e.preventDefault();
    alert("Call is currently unreachable. Please try again later.")
  }

  const Fome_Submit = (e) => {
   e.preventDefault();

    alert
      (`Form Details
        Name: ${Name}
        Email: ${Email}
        Message: ${Text}

        All details submitted successfully. 
  `);

  setName('');
  setEmail('');
  setText('')


  }

  const [Name, setName] = useState('');
  const [Email, setEmail] = useState('');
  const [Text, setText] = useState('');


  return <>
    <div className={styles.Main_Conyainer}>

      <div className={styles.Fome_container}>



        <form 
        onSubmit={Fome_Submit}
        className={styles.Fome} >
          <div className={styles.Button_Container}>
            <button
              onClick={VIA_SUPPORT_CHAT}
              className={styles.Buttton}>💬 VIA SUPPORT CHAT</button>
            <button
              onClick={VIA_CALL}
              className={styles.Buttton}>📞 VIA CALL</button>
          </div>


          <button className={styles.Buttton_VIA_Email}>💬 VIA EMAIL FOME</button>

          <div className={styles.input_container}>
            <label>Name :</label>
            <input
              value={Name}
              onChange={(e) => {
                setName(e.target.value);
              }}

              className={styles.Main_input} type="text" />
          </div>

          <div className={styles.input_container} >
            <label>E-Mail :</label>
            <input
              value={Email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              className={styles.Main_input} type="email" />
          </div>

          <div className={styles.input_container}>
            <label>TEXT :</label>
            <textarea
              value={Text}
              onChange={(e) => {
                setText(e.target.value);
              }}
              className={styles.Main_Area_input}></textarea>
          </div>
          <button type="sumbit" className={styles.submit_button}>SUBMIT</button>
        </form>

      </div>
      <div className={styles.Contect_US_image_container}>
        <img className={styles.Contect_US_image} src={Contect_US_image} />
      </div>
    </div>
  </>
}


export default Main_component