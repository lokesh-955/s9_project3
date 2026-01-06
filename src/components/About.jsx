import { Link } from "react-router-dom";
import "../components/styles.css"
function About(){
    return(
        <>
        
        <div className="head">
        <Link to="/">Main</Link> 
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/Contact">Contact</Link>
        <br></br>
        </div>
        <h1>This is About page</h1>
        </>
    )
}

export default About