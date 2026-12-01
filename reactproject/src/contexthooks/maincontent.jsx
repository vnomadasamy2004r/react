import { useState } from "react";
import Firste from "./first";
import Context from "./context";


function Maincontent(){
    const [input,useinput]=useState("");
    return(
        <>
        content
        <input onChange={(e)=>useinput(e.target.value)} type="text" placeholder="Enter your Title"></input>
        <Context.Provider value={input}>
        <Firste></Firste>
        </Context.Provider>
        </>
    )
}
export default Maincontent;