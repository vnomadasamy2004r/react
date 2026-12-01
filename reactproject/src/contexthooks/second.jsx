import { useContext, useState } from "react"
import Context from "./context"
import Third from "./third";
import {data} from "react-router-dom"

function Second(){
    const info=useContext(Context);
    const [name,setname]=useState("");
    const [age,setage]=useState("");
    return(
        <>
        <p>second </p>
        <input onChange={(e)=>setname(e.target.value)} type="text" placeholder="enter your name"></input>
        <input onChange={(e)=>setage(e.target.value)} type="number" placeholder="Enter your age"></input>

        <p>{info}</p>
        <Context.Provider value={{info,name,age}}>
        < Third></Third>
        </Context.Provider>
        </>
    )
}
export default Second;