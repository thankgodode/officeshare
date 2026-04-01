import backIcon from "../assets/back-icon100.png"
import { Fragment, useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router"

export default function JoinServerScreen() {
    const [servers, setServers] = useState([])
    const [isConnected, setIsConnected] = useState([])
    const navigate = useNavigate()
    let intervalRef = useRef(null)

    const dummy = [{name:"THANKGOD-PC", address:"192.689.5"},{name:"BIG-JOSH-PC", ip:"192.157.89.10"},{name:"BONIFACE-PC", ip:"127.5.5.30"},{name:"KOLADE-PC", ip:"0.0.0.0"}]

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

    function joinServer(service,id) {
        window.electronAPI.joinServer(service)
        clearInterval(intervalRef.current)
        
        const status = dummy.map((el, i) => i === id)
        console.log(status)
        setIsConnected(status)
    }

    function disconnectServer(ip) {
        window.electronAPI.disconnectServer(ip)

        setIsConnected([])
        intervalRef.current = setInterval(() => {
            console.log("Finding...")
            window.electronAPI.findServer()
        }, 2000)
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
                                <div className="server-item" style={{filter:isConnected.length > 0 && !isConnected[i] ? "blur(5px)":""}}>
                                    <h4 style={{ margin: 0, padding: 0, fontSize:"0.8rem" }}>{el.name}</h4>
                                    {!isConnected[i] &&
                                        <button onClick={() => {
                                                joinServer(el,i)
                                            }} className="connect btn"
                                            disabled={isConnected.length > 0 && !isConnected[i] ? true:false}
                                            style={{cursor: isConnected.length && !isConnected[i] ? "default":"pointer"}}
                                        >
                                            Connect
                                        </button>
                                    }
                                    {isConnected[i] &&
                                        <button onClick={() => {
                                                disconnectServer(el.ip)
                                            }}
                                            className="disconnect btn"
                                            // disabled={!isConnected[i] && true}
                                        >
                                            Disconnect
                                        </button>
                                    }
                                </div>
                            )
                        })
                    }
                </div>}
            </div>
        </section>
    )
}