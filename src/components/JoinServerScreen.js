import backIcon from "../assets/back-icon100.png"
import { Fragment, useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router"

export default function JoinServerScreen() {
    const [servers, setServers] = useState([])
    const navigate = useNavigate()
    let intervalRef = useRef(null)

    useEffect(() => {
        window.electronAPI.onServerFound((service) => {
            setServers([service])
        })
        
        window.electronAPI.onServerLost((id) => {
            setServers(prev => prev.filter(s => s.fqdn !== id));
        });

        intervalRef.current = setInterval(() => {
            console.log("Finding...")
            window.electronAPI.findServer()
            
        }, 2000)
        
        return () => {
            clearInterval(intervalRef.current)
        }
    }, [])
    
    function closeJoin() {
        window.electronAPI.stopBrowsing()    
        clearInterval(intervalRef.current)
        console.log("Stop browsing.")
        navigate("/")
    }

    function joinServer(service) {
        window.electronAPI.joinServer(service)
    }

    return (
        <section className="join-server">
            <img onClick={closeJoin} src={backIcon} alt="back icon" className="back-icon" />
            <div>
                <h1>Available Server:</h1>
                {servers.length < 1 && <label>Searching for available server(s)...</label>}
                {servers.length > 0 && <div className="server-list">
                    {servers.length > 0 &&
                        servers.map((el, i) => {
                            return (
                                <div className="server-item" onClick={() => {
                                    joinServer(el)
                                }}>
                                    <h4 style={{ margin: 0, padding: 0 }}>{el.name}</h4>
                                </div>
                            )
                        })
                    }
                </div>}
            </div>
        </section>
    )
}