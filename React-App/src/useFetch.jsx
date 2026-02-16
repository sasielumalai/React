import { useState,useEffect} from "react";
 
const useFetch=(url)=>{
    const [data,setData]=useState(null)
    const[error,setError]=useState(null)
    useEffect(()=>{
        setTimeout(()=>{

     
       fetch(url)
      .then((response)=>{
         if(!response.ok){
            throw Error("couldn't retrieve data")
         }
            console.log(response);
            return response.json()
        }
    ).then(data=>setData(data))//to set this value to courses
        // },[courses]);--it run only depend on courses
        .catch((error)=>{console.log(error.message);
            setError(error.message);//seting error msg to error state
    })
},1000)//to display output in given time after

    }, []);
    return [data,error,setData]
}
export default useFetch;
