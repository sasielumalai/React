import { useEffect, useState,useContext,useRef } from "react";
import { dataContext } from "./home";

function Counter(){
    const [count,setCount]=useState(0);
    let refCount=useRef(0) //var useEffect-used to update without re-render in compound
    const data=useContext(dataContext)
    function inc(){

        /**update -->react do batchupdate if  setCount(count+1);
         * setCount(count+1); this two lines output is 2,4, it doen't update so output is 1,2,(batchupdate),
         *  so use update like (preCount),if u use count it can't apply */
        // setCount(preCount=>preCount+1);
        // // console.log(count)//both run asyn manner , for this useeffect if u want
        //  setCount(preCount=>preCount+1);
         setCount(count+1);
         refCount.current ++;
         console.log("count"+count);
         console.log("refcount"+refCount.current);
    }
    useEffect(()=>{
        // console.log(count)
        // console.log(refCount)
    })
    // },[count])
    return(
        <>
        <h2>{data}</h2>
        {/* <h2>{props.value}</h2> */}
        {/* <h2 className="m-5">{count}</h2> ignore below error */}
        <h2 className="m-5">{refCount.current}</h2>
        <button className='mx-5 btn btn-primary' onClick={inc}>Up</button>
        <button className="btn btn-secondary" onClick={()=>{setCount(refCount.current)}}>Update</button>
        </>
    )
}
export default Counter;