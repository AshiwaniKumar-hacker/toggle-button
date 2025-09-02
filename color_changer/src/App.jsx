import { useState } from "react";

function App(){
const [bgColor,setbgColor]=useState("");

 return(
<div  style={{backgroundColor:bgColor,minHeight:"100vh",display:"flex",justifyContent:"center", alignItems:"center"}}>

  <button style=
  {{height:"100px",width:"200px",backgroundColor:"blueviolet", border:"10px solid",borderColor:bgColor==="black"?"white":"black" ,borderRadius:"50px", color:bgColor==="black"?"white":"black",fontWeight:"bold",fontFamily:"fantasy",fontSize:"23px",cursor:"pointer"}}

  onClick={()=>setbgColor(bgColor==="black"?"":"black")

  }>
    {bgColor==="black"?"LightMode":"DarkMode"}
  </button>

</div>
 )
}
export default App;
