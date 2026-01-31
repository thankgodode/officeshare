import { Link, useNavigate } from "react-router"
import backIcon from "../assets/back-icon100.png"

export default function CreateServerScreen() {
    const navigate = useNavigate()
    function closeServer() {
        window.electronAPI.stopServer()

        navigate("/")
    }

    return (
        <>
            <section className="create-server">
                <img onClick={closeServer} src={backIcon} alt="back icon" className="back-icon"/>
                <div>
                    <h1>Status:</h1>
                    <label>Waiting for client(s) to join...</label>
                </div>
            </section>
        </>
    )
}