import styles from "./ContactAdv.module.css"
const ContactAdv = () => {
    return (<div className={styles.AdvContainer}>
        <div className={styles.leftContainer}>
            <div className={styles.innerleft}>
                <h1>Keep your people <br /><span>close</span></h1>
                <p>Save, search and organise all your contacts in one simple place</p>
                <a className={styles.AddContact}>+ Add contact</a>
            </div>
        </div>
        <div className={styles.rightContainer}>

            <div className={styles.ContactContainer}>
                <div className={styles.Namelogo1}>
                    AS
                </div>
                <div className={styles.innerDet}>
                    <p className={styles.Name}>Aman Sharma</p>
                    <p className={styles.Group}>Friend</p>

                </div>


            </div>

            <div className={styles.ContactContainer} style={{ margin: "0 0 0 7rem" }}>
                <div className={styles.Namelogo2}>
                    AS
                </div>
                <div className={styles.innerDet}>
                    <p className={styles.Name}>Aman Sharma</p>
                    <p className={styles.Group}>Friend</p>

                </div>


            </div>

            <div className={styles.ContactContainer}>
                <div className={styles.Namelogo3}>
                    AS
                </div>
                <div className={styles.innerDet}>
                    <p className={styles.Name}>Aman Sharma</p>
                    <p className={styles.Group}>Friend</p>

                </div>


            </div>


        </div>


    </div>)
}

export default ContactAdv