import { useState ,useContext} from "react";
import {Link} from 'react-router-dom';
import Counter from "./counter";
import { dataContext } from "./home";

function Login() {
    const[pwd1,setPwd1]=useState("");
    const[pwd2,setPwd2]=useState("");
    const[same,setSame]=useState(true)


    function handlePwd1Change(event){
      setPwd1(event.target.value)
    }
     function handlePwd2Change(event){
      setPwd2(event.target.value)
      console.log(pwd1,pwd2)
       if(pwd1 == event.target.value){
      console.log("same")
      setSame(true)
     }
     else{
      console.log("not same")
      setSame(false)
     }
    }
  //  const data=props.value;
 const data=useContext(dataContext)
  return (
    
    <>
    <h2>{data}</h2>
    {/* <Counter  value={data}/> */}
    <Counter />
    <Link to='/'>home</Link>
      <form className="my-5" style={{width:"50%",margin:"auto"}}>
        <div className="mb-3">
          <label  className="form-label">
            Email address
          </label>
          <input
            type="email"
            className="form-control"
            
            aria-describedby="emailHelp"
          />
         
        </div>
        <div className="mb-3">
          <label  className="form-label">
            Password
          </label>
          <input value={pwd1}
            type="password"
            className="form-control"
            onChange={handlePwd1Change}
            
          />
        </div>
         <div className="mb-3">
          <label  className="form-label">
            Re-enter Password
          </label>
          <input value={pwd2}
            type="password"
            className="form-control"
             onChange={handlePwd2Change}
             
            
          />
        </div>
        <div className="mb-3 form-check">
          <input
        
            type="checkbox"
            className="form-check-input"
            
          />
          <label className="form-check-label" >
            I Agree
          </label>
        </div>
 {/* {same && <p>pw match</p>} */}
 {!same && <p>pw notmatch</p>}
        <button type="submit" className="btn btn-primary">
          Create Account
        </button>
      </form>
    </>
  );
}
export default Login;
