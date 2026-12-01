
import { Link, Outlet } from "react-router-dom";

function Mainapi(){
    return(
        <>
        <div className="d-flex justify-content-between">
        <h2>Axios concept</h2>
           <Link to="/" className="btn btn-danger">Logout</Link>
        </div>
     
        <div className="d-flex justify-content-center gap-5">
            <Link to="/mainapi/post" className="btn btn-primary mt-3">Post</Link>
            <Link to="/mainapi/put" className="btn btn-info mt-3">Put</Link>
            <Link to="/mainapi/get" className="btn btn-dark mt-3">Get</Link>
            <Link to="/mainapi/delete" className="btn btn-warning mt-3">Delete</Link>
        </div>
        <Outlet></Outlet>
        </>
    )
}
export default Mainapi;