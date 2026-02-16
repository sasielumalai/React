import { createContext, useState, useEffect } from "react";
import Login from "./login";
import { Link,useNavigate } from "react-router-dom";

export const dataContext = createContext();

function Home() {
    const navigate=useNavigate(); 
  const [posts, setPosts] = useState(null);
  const data="DataData";

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    

    fetch("http://localhost:3000/posts", { signal })
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        console.log(data);
        setPosts(data);
      })
      .catch((error) => {
        console.log(error.message);
      });
//cleanup function
    return () => {
      console.log("unmounting");
      controller.abort();
    };
  }, []);

  return (
    <div className="container">
      {/* <Link to="/log">Log in</Link> */}
        
        <dataContext.Provider value={data} >   /* login compo wrapped under datacontext to pass login ,but we need to pass counter com,see code in counter
        {/* <Login  /> */}
        </dataContext.Provider>
       
        

      <div className="row justify-content-center m-3">
        {posts &&
          posts.map((post) => (
            <div
              key={post.id}
              className="card m-3"
              style={{ width: "18rem" }}
            //   onClick={navigate('/post')} --if we run this code it execute during loading(render) before get value
              onClick={()=>{navigate('/post/'+post.id)}} //if give id (router-main.jsx write with id) dont no how to read
            >
              <div className="card-body">
                <h5 className="card-title">{post.title}</h5>
                {/* <p className="card-text">{post.body}</p> */}
             
              </div>
            </div>
          ))}
      </div>
    </div>
    
  );
}

export default Home;
