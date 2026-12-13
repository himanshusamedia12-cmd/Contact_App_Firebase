import styles from "./MainContact.module.css"

const MainContain = () => {
    return (<div className={styles.MainContain}>

        <div id="#Contact" className={styles.AddContact}>
            <h4>Add contact</h4>
            <form>

                <div className={styles.inputcontainer}>
                    <label>Name</label>
                    <input type="text" />
                </div>

                <div className={styles.inputcontainer}>
                    <label>Phone</label>
                    <input type="text" />
                </div>

                <div className={styles.inputcontainer}>
                    <label>Emain</label>
                    <input type="email" />
                </div>

                <div className={styles.inputcontainer}>
                    <label>Group</label>
                    <select id="Group">
                        <option value="friend">Friend</option>
                        <option value="family">Family</option>
                        <option value="work">Work</option>
                    </select>
                </div>


                <button className={styles.SaveButton}>Save Contact</button>
            </form>
        </div>

        <div className={styles.Contactlist}>

            <input className={styles.Search} type="text" placeholder="Scear by Name or Phone Number" />
            <div className={styles.Contact}>
                <div className={styles.ContactCard}>
                    <div className={styles.DetalContaner}>
                        <div className={styles.NameLogo}>
                            AS
                        </div>
                        <div className={styles.ContactDetals}>
                            <div className={styles.NameGrop}>
                                <p className={styles.Name}>Aman Sharma </p><div className={styles.Grop}>Friend</div>
                            </div>
                            <p><span className={styles.phoneNum}>457679y899</span> <span className={styles.email}>aman@example.com</span>
                            </p>

                        </div>
                    </div>
                    <div className={styles.buttonContainer}>
                        <button className={styles.Edit}>Edit</button>
                        <button className={styles.Delete}>Delete</button>

                    </div>


                </div>
                <div className={styles.contact}>
                    <div className={styles.ContactCard}>
                        <div className={styles.DetalContaner}>
                            <div className={styles.NameLogo}>
                                AS
                            </div>
                            <div className={styles.ContactDetals}>
                                <div className={styles.NameGrop}>
                                    <p className={styles.Name}>Aman Sharma </p><div className={styles.Grop}>Friend</div>
                                </div>
                                <p><span className={styles.phoneNum}>457679y899</span> <span className={styles.email}>aman@example.com</span>
                                </p>

                            </div>
                        </div>
                        <div className={styles.buttonContainer}>
                            <button className={styles.Edit}>Edit</button>
                            <button className={styles.Delete}>Delete</button>

                        </div>

                    </div>
                </div>

                <div className={styles.contact}>
                    <div className={styles.ContactCard}>
                        <div className={styles.DetalContaner}>
                            <div className={styles.NameLogo}>
                                AS
                            </div>
                            <div className={styles.ContactDetals}>
                                <div className={styles.NameGrop}>
                                    <p className={styles.Name}>Aman Sharma </p><div className={styles.Grop}>Friend</div>
                                </div>
                                <p><span className={styles.phoneNum}>457679y899</span> <span className={styles.email}>aman@example.com</span>
                                </p>

                            </div>
                        </div>
                        <div className={styles.buttonContainer}>
                            <button className={styles.Edit}>Edit</button>
                            <button className={styles.Delete}>Delete</button>

                        </div>

                    </div>
                </div>

                <div className={styles.contact}>
                    <div className={styles.ContactCard}>
                        <div className={styles.DetalContaner}>
                            <div className={styles.NameLogo}>
                                AS
                            </div>
                            <div className={styles.ContactDetals}>
                                <div className={styles.NameGrop}>
                                    <p className={styles.Name}>Aman Sharma </p><div className={styles.Grop}>Friend</div>
                                </div>
                                <p><span className={styles.phoneNum}>457679y899</span> <span className={styles.email}>aman@example.com</span>
                                </p>

                            </div>
                        </div>
                        <div className={styles.buttonContainer}>
                            <button className={styles.Edit}>Edit</button>
                            <button className={styles.Delete}>Delete</button>

                        </div>

                    </div>
                </div>


                <div className={styles.contact}>
                    <div className={styles.ContactCard}>
                        <div className={styles.DetalContaner}>
                            <div className={styles.NameLogo}>
                                AS
                            </div>
                            <div className={styles.ContactDetals}>
                                <div className={styles.NameGrop}>
                                    <p className={styles.Name}>Aman Sharma </p><div className={styles.Grop}>Friend</div>
                                </div>
                                <p><span className={styles.phoneNum}>457679y899</span> <span className={styles.email}>aman@example.com</span>
                                </p>

                            </div>
                        </div>
                        <div className={styles.buttonContainer}>
                            <button className={styles.Edit}>Edit</button>
                            <button className={styles.Delete}>Delete</button>

                        </div>

                    </div>
                </div>
                <div className={styles.contact}>
                    <div className={styles.ContactCard}>
                        <div className={styles.DetalContaner}>
                            <div className={styles.NameLogo}>
                                AS
                            </div>
                            <div className={styles.ContactDetals}>
                                <div className={styles.NameGrop}>
                                    <p className={styles.Name}>Aman Sharma </p><div className={styles.Grop}>Friend</div>
                                </div>
                                <p><span className={styles.phoneNum}>457679y899</span> <span className={styles.email}>aman@example.com</span>
                                </p>

                            </div>
                        </div>
                        <div className={styles.buttonContainer}>
                            <button className={styles.Edit}>Edit</button>
                            <button className={styles.Delete}>Delete</button>

                        </div>

                    </div>

                    <div className={styles.ContactCard}>
                        <div className={styles.DetalContaner}>
                            <div className={styles.NameLogo}>
                                AS
                            </div>
                            <div className={styles.ContactDetals}>
                                <div className={styles.NameGrop}>
                                    <p className={styles.Name}>Aman Sharma </p><div className={styles.Grop}>Friend</div>
                                </div>
                                <p><span className={styles.phoneNum}>457679y899</span> <span className={styles.email}>aman@example.com</span>
                                </p>

                            </div>
                        </div>
                        <div className={styles.buttonContainer}>
                            <button className={styles.Edit}>Edit</button>
                            <button className={styles.Delete}>Delete</button>

                        </div>

                    </div>

                    <div className={styles.ContactCard}>
                        <div className={styles.DetalContaner}>
                            <div className={styles.NameLogo}>
                                AS
                            </div>
                            <div className={styles.ContactDetals}>
                                <div className={styles.NameGrop}>
                                    <p className={styles.Name}>Aman Sharma </p><div className={styles.Grop}>Friend</div>
                                </div>
                                <p><span className={styles.phoneNum}>457679y899</span> <span className={styles.email}>aman@example.com</span>
                                </p>

                            </div>
                        </div>
                        <div className={styles.buttonContainer}>
                            <button className={styles.Edit}>Edit</button>
                            <button className={styles.Delete}>Delete</button>

                        </div>

                    </div>

                    <div className={styles.ContactCard}>
                        <div className={styles.DetalContaner}>
                            <div className={styles.NameLogo}>
                                AS
                            </div>
                            <div className={styles.ContactDetals}>
                                <div className={styles.NameGrop}>
                                    <p className={styles.Name}>Aman Sharma </p><div className={styles.Grop}>Friend</div>
                                </div>
                                <p><span className={styles.phoneNum}>457679y899</span> <span className={styles.email}>aman@example.com</span>
                                </p>

                            </div>
                        </div>
                        <div className={styles.buttonContainer}>
                            <button className={styles.Edit}>Edit</button>
                            <button className={styles.Delete}>Delete</button>

                        </div>

                    </div>

                    <div className={styles.ContactCard}>
                        <div className={styles.DetalContaner}>
                            <div className={styles.NameLogo}>
                                AS
                            </div>
                            <div className={styles.ContactDetals}>
                                <div className={styles.NameGrop}>
                                    <p className={styles.Name}>Aman Sharma </p><div className={styles.Grop}>Friend</div>
                                </div>
                                <p><span className={styles.phoneNum}>457679y899</span> <span className={styles.email}>aman@example.com</span>
                                </p>

                            </div>
                        </div>
                        <div className={styles.buttonContainer}>
                            <button className={styles.Edit}>Edit</button>
                            <button className={styles.Delete}>Delete</button>

                        </div>

                    </div>


                </div>



            </div>

        </div>


    </div>)
}

export default MainContain