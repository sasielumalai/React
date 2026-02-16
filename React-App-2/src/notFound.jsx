import { Link } from "react-router-dom"

function NotFound(){
 return(
    <>
    <h2>Error 4040 page not error</h2>
    <a className="btn btn-primary" href="/">Home</a>   {/*//this tag go server but in react it dont go so use link tag*/}
    
    <Link className="btn btn-danger" to="/">Home</Link> 

    </>
 )


}
export default NotFound;