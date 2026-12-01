import { useEffect, useState } from "react"

function Task(){
    const [count,setcount]=useState(0);
    const [collect,setcollect]=useState("-");
    useEffect(()=>{
        if(count>0){
            console.log("count increment:",count);
        }
        else if(count<0){
            console.log("count decrement:",count);
        }
        return ()=>{
         setTimeout(()=>{
         setcount(0);
         },15000)}
    },[count]);

    return(
        <>
        <h2>updated count</h2>
        <p>{count}</p>
        <button onClick={()=>setcount(count+1)} className="btn btn-primary mb-3">increment</button>
        <button onClick={()=>setcount(count-1)} className="btn btn-warning mb-3">decrement</button>
        <br></br>
        <input type="text" placeholder="Enter your data" onChange={(e)=>setcollect(e.target.value)}></input>
        <p>{collect}</p>

        </>
    )
}
export default Task;