import "../css/sidebar.css"
import logo from "../assets/logo.png"
import Sidebaritems from "./Sidebaritems"

export default function Sidebar() {
    return (
        <div className="sidebar">
            <div className="logo">
                <a href="">
                    <img src={logo} alt="logo" width="100%" />
                </a>

            </div>

            <div className="barbody">
                <div className="bartop">
                    <Sidebaritems nome="Dashboard" />
                    <Sidebaritems nome="Tarefas" />
                    <Sidebaritems nome="Projetos" />
                    <Sidebaritems nome="Calendário" />
                </div>
                <div className="barbottom">
                    <Sidebaritems nome="Configurações"/>
                    <Sidebaritems nome="Login"/>
                </div>
            </div>

        </div>
    )
}