import style from "./contactForm.module.css"
import Button from '../button/Button'
import { MdOutlineMessage } from "react-icons/md";
import { IoCallOutline } from "react-icons/io5";
import { useEffect, useState } from "react";
import axios from "axios"

const ContactForm = () => {
    const [inputvalue, setInputValue] = useState({ name: "", email: "", textarea: "" })

    const [newform, setNewForm] = useState([])

    useEffect(()=>{
        axios.get("http://localhost:3000/posts")
        .then((res)=>{
            setNewForm(res.data)
        }).catch((err)=>{
            console.log("error");
        })
    },[])


    const Support = () => {
        alert("Via Support Chat Enable")

    }

    const HandleSubmite = (e) => {
        e.preventDefault()
        axios.post("http://localhost:3000/posts",inputvalue)
        .then((res)=>{
            setNewForm([...newform, res.data])
        }).catch((err)=>{
            console.log("error");
        })
        setInputValue({ name: "", email: "", textarea: "" })

    }

    return (
        <>
            <div className="container">
                <div className={style.contactWrapper}>
                    <div className={style.form}>
                        <div className={style.btn1}>
                            <Button
                                onClick={Support}
                                icon={<MdOutlineMessage fontSize="24px" />}
                                text="VIA SUPPORT CHAT"
                            />
                            <Button
                                icon={<IoCallOutline fontSize="24px" />}
                                text="VIA CALL"
                            />
                        </div>
                        <div >
                            <Button
                                isOutline={true}
                                icon={<MdOutlineMessage fontSize="24px" />}
                                text="VIA EMAIL FORM"
                            />
                        </div>

                        <form onSubmit={(e) => HandleSubmite(e)}>
                            <div className={style.formControl}>
                                <label htmlFor="name">Name</label>
                                <input type="text" name="name"
                                    onChange={(e) => setInputValue({ ...inputvalue, name: e.target.value })}
                                    value={inputvalue.name}
                                />

                            </div>
                            <div className={style.formControl}>
                                <label htmlFor="email">Email</label>
                                <input type="email" name="email"
                                    onChange={(e) => setInputValue({ ...inputvalue, email: e.target.value })}
                                    value={inputvalue.email}

                                />

                            </div>
                            <div className={style.formControl}>
                                <label htmlFor="Text Area">Text Area</label>
                                <textarea name="textarea" rows={7}
                                    onChange={(e) => setInputValue({ ...inputvalue, textarea: e.target.value })}
                                    value={inputvalue.textarea}
                                />

                            </div>

                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "right"
                                }}
                            >
                                <Button text="SUBMIT" />
                            </div>
                        </form>

                        <div className={style.listItems}>
                            <ul>
                                {newform.map((val, index) => (
                                    <li key={index}>
                                        <p>Name: {val.name}</p>
                                        <p>Email: {val.email}</p>
                                        <p>Message: {val.textarea}</p>
                                    </li>

                                ))}

                            </ul>
                        </div>
                    </div>
                    <div className={style.serviceImg}>
                        < img src="/image/Service 24_7-pana 1.svg" alt="logo" />
                    </div>
                </div>


            </div>
        </>
    )
}

export default ContactForm
