import styles from "./Header.module.css"

const Header = () => {

  
    

    return (<div className={styles.Header}>
        <div >Contact<span>Hub</span></div>
    
        <nav>
              <a href="#Contact">Contact</a>
              <a href="#Addnew">Add new</a>
    
       </nav>

    </div>)
}

export default Header