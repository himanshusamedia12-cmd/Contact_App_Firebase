import React from "react";
import styles from "./Nevigation.module.css"
import LogoImage from "../../Images/Frame.png"

const Nevigation = () => {

    console.log(styles);
    return <div className={styles.Header_container}>

        <div className={styles.Logo_container}>
            <img src={LogoImage} />
        </div>
        <div className={styles.Header_components}>
            <span>HOME</span>
            <span>ABOUT</span>
            <span>CONTACTE</span>
        </div>

    </div>
}


export default Nevigation