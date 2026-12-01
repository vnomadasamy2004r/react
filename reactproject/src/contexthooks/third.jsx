import { useContext } from "react";
import Context from "./context";

function Third(){
    const data=useContext(Context);
    return(
        <>
      <p>third</p>  
      <p>{data.info}</p>
      <p>{data.name}</p>
      <p>{data.age}</p>
        </>
    )
}
export default Third;