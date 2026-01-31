import { Link } from "react-router"
import backIcon from "../assets/back-icon100.png"
import { Fragment, useEffect, useState } from "react"
import { useNavigate } from "react-router"
import net from "net"

export default function JoinServerScreen() {
    const [servers, setServers] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        window.electronAPI.findServer()
        
        window.electronAPI.onServerFound((service) => {
            setServers([service])
        })
        
        window.electronAPI.onServerLost((id) => {
            setServers(prev => prev.filter(s => s.fqdn !== id));
        });
    }, [])
    
    function closeJoin() {
        window.electronAPI.stopBrowsing()    
        navigate("/")
    }

    function joinServer(service) {
        window.electronAPI.joinServer(service)
    }

    return (
        <section className="join-server">
            <button onClick={closeJoin}>
                <img src={backIcon} alt="back icon" className="back-icon" />
            </button>
            <div>
                <h1>Available Server:</h1>
                {servers.length < 1 && <label>Searching for available server(s)...</label>}
                <Fragment className="server-list">
                    {servers.length > 0 &&
                        servers.map((el, i) => {
                            return (
                                <div className="server-item" onClick={() => {
                                    joinServer(el)
                                }}>
                                    <label>{el.name}</label>
                                </div>
                            )
                        })
                    }
                </Fragment>
            </div>
        </section>
    )
}