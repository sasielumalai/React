// import styles from './Course.module.css'--(module css)used for long coded file
// import ABD from './assets/ABD.jpg'
// import PropTypes from 'prop-types'
import { useState} from "react";
function Course(props){
// internal css
//const styles={
//     backgroundColor:"green"
// }
    // if(props.show==true){
   // var purchased=false;
  const[purchased,setPurchased]= useState(false)

   function BuyCourse(discount){
    console.log(props.name,"purchased with",discount,"% discount");
    setPurchased(true);
    console.log(purchased);
   }
//    useEffect(()=>{console.log("inside effect called");
//     console.log(purchased) // it is right
    // console.log(setPurchased) it is wrong so don't give it
//    })
    
    return(
        //inter css --> <div style={styles}>
        //external css --><div className="card"></div>
    //   props.name && <div className="card">---this return value only both true if prop.name is empty anything not displayed
    <div className="card">
            <img src={props.image} alt="" />
            <h3>{props.name}</h3>
            <p>{props.price}</p>
            {/* <p>{props.rating}</p> */}
            {/* <button onClick={(event)=>{BuyCourse(20);console.log(event)}}>Buy Now</button> */}
            <button onClick={()=>{BuyCourse(20);console.log()}}>Buy Now</button>
            <button onClick={()=> props.delete(props.id)} >Delete</button>
            <p>{purchased?"Alreaddy Purchased":"Getit Now"}</p>

        </div>
    );
}
// else{
//     return( 
//         <div className="card"> Course not true</div>
//     );
// }
// }

//to verify the value of the props ,if not right it show war in console(it not work me)
// Course.propTypes={
//     name:PropTypes.string,
//     rating:PropTypes.number,
//     show:PropTypes.bool
// }

// default props example for img 2,any value is not present in props like img have alt(it not work for react+18 ver)
// Course.defaultProps = {
//   name:"Code Io Course",
//   price:"1 like +1 Sub",
//   image: ABD
// }
export default Course;      