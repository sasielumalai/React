import { useState } from "react";
import { useParams } from "react-router-dom";
function Post(){
    const [post,setPost]=useState(null)
    const {id}=useParams();//to get id from useParams
    
    fetch("http://localhost:3000/posts/"+id)
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        console.log(data);
        setPost(data);
      })
      .catch((error) => {
        console.log(error.message);
      });
    return(
        <>
      {post && <div className="container m-5">  post:{id}
        <h2>{post.title}</h2>
        <p>{post.body}</p></div>
}
        </> 
    );
}
export default Post;

   
      