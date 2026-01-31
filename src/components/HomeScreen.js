import { Link } from "react-router";

export default function HomeScreen() {

    const createServer = async() => {
        await window.electronAPI.createServer()
    }


    return (
        <section className="home-screen">
            <Link to="/create">
                <button onClick={createServer}>
                    Create Server
                </button>
            </Link>
            <Link to="/join">
                <button>
                    Join Server
                </button>
            </Link>
        </section>
    )
}

