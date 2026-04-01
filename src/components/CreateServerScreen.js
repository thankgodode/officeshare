import { Link, useNavigate } from "react-router"
import backIcon from "../assets/back-icon100.png"
import { useState, useEffect } from "react"

export default function CreateServerScreen() {
    const [clients, setClients] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        window.electronAPI.onClientNotify((list) => {
            setClients(list)
        })
    },[])

    async function closeServer() {
        await window.electronAPI.stopServer()

        navigate("/")
    }
    return (
        <>
            <section className="create-server">
                <img onClick={closeServer} src={backIcon} alt="back icon" className="back-icon"/>
                <div>
                    <h1>Status:</h1>
                    {clients.length < 1 && <label>Waiting for client(s) to join...</label>}
                    {clients.length > 0 && 
                        <ul className="joined-clients">
                            {clients.map((el, i) => {
                                return (
                                    <li className="clients">
                                        {el.name}
                                    </li>
                                )
                            })}
                        </ul>
                    }
                </div>
                {clients.length>0 && <button className="start-btn">Continue</button>}
            </section>
        </>
    )
}