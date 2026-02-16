
import Course from "./Course";
import useFetch from "./useFetch";
// import ABH from "./assets/ABH.jpg";
// import ABV from "./assets/ABV.jpg";
// import ABD from "./assets/ABD.jpg";
//import { useState,useEffect} from "react";

function CourseList(){
 // const [courses,setCourses]=useState(null)
 const [courses,error,setCourses]=useFetch('http://localhost:3000/courses'); //url is value for arguments for diff api end point
    // [
    
    //     { 
    //         id:1,
    //         name:"HTML",
    //      price:199,
    //       image:ABH,
    //        rating:5
    //     },
    //       {
    //         id:2,
    //          name:"CSS",
    //      price:299,
    //       image:ABV,
    //        rating:5
    //     },
    //      {
    //         id:3,
    //         name:"JS",
    //         price:399,
    //         image:ABD,
    //         rating:4
    //     },
    //     {
    //         id:4,
    //         name:"React",
    //         price:499,
    //         image:ABH,
    //         rating:4
    //     }
    
    // ]);
   // const [dummy,setDummy]=useState(true)
//    const[error,setError]=useState(null)
//     useEffect(()=>{
     /***during fetching ,component is unmounted,for this fetch cancel  using this code  */
    //  const controller=new AbortController();
    //  const signal=controller.signal;


//         setTimeout(()=>{

//         // console.log('use Effect called');
//         // console.log(dummy)
//         /**getting free jsonplaceholder from online get it url  */
//       //  fetch('https://jsonplaceholder.typicode.com/posts',{signal})//(it is get request,return as a promises to handle (use '.then')
//        /**locally hosting */ 
//        fetch('http://localhost:3000/courses')
//       .then((response)=>{
//          if(!response.ok){
//             throw Error("couldn't retrieve data")
//          }
//             console.log(response);
//             return response.json()
//         }
//     ).then(data=>setCourses(data))//to set this value to courses
//         // },[courses]);--it run only depend on courses
//         .catch((error)=>{console.log(error.message);
//             setError(error.message);//seting error msg to error state
//     })
// },1000)//to display output in given time after
/***cleanup function */
// return ()=>{
//     console.log("unmounting"); //it run when unmounting occurs this cleanup work, if it run when homescreen because of strictmode in main.jsx
  //controller.abort();--cancel fetching during unmounted component

// }

//     },[]);
    //})it run any state changes
//},[]);-->it doen't run any states change,it run only one time
    function handleDelete(id){
    const newCourse=courses.filter((course)=>course.id !=id)
    setCourses(newCourse);
    }

//sorting
 //   courses.sort((x,y)=>y.price-x.price)//it will display in descending order
//flittering
//const vfcourses=courses.filter((course)=>course.price<200)
    // const courseList=vfcourses.map(
    if(!courses){ //courses are empty this code return empty fragement,because api fetch data before that map code run,it show error
       return (<>
      {!error && <img src="React-App\data\assets\loading.gif"></img>} {/**this img not for me */}
       {error && <p>{error}</p>}   {/*,it run when error occur , above code run if no error.  conditional redering */}
       </>);
    } 
    
    const courseList=courses.map(
        (course)=>

        <Course 
        key={course.id}//to give unique key for each element,otherwise it key warnining in inspect,optional key={course.id}
        name={course.name}
         price={course.price}
         image={course.image}
         id={course.id}
         delete={handleDelete}
        // rating={course.rating} 
        />)
    
         return(
        
               <>
             {courseList}
          {/* <button onClick={()=>setDummy(false)}>Dummy Delete</button> */}
             </>
    );


}
export default CourseList;
//to host locally run this Command : npx json-server --watch data/dummyData.json --port 3000 --static ./data