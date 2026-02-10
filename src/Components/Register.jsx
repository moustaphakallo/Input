import { useState } from "react";

function Register() {
  const [name, setName] = useState("");

  return (
 <div className="card">
     <div  className="card-text">
      <h2 className=" disagne">Register disagne form</h2>
      <input
        type="text"
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />
      <input type="text" onChange={(e)=> setName(e.target.value)} placeholder="last Name"/>
      <input type="text"onChange={(e)=>setEmail(e.target.value)}placeholder="enter your Email" />
      <input type="text" onChange={(e)=>setCuntury(e.target.value)}placeholder="enter cuntry Name"/>
       <input type="text" onChange={(e)=>setPassword(e.target.value)}placeholder="enter Password Number"/>
      <button type="submit">Submit</button>

       <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. </p>
       <p className="Lorem">Lorem ipsum dolor sit amet consectetur adip</p>
    </div>
    <h1 className="dolor">consectetur adip</h1>
 </div>
  );
}

export default Register;
