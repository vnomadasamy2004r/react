import {Link, Outlet} from "react-router-dom";

function Mainpage(){
    return(
        <>
        <p>Main page</p>
        <div className="d-flex gap-2 justify-content-center">
        <Link to="/useeffect" className="btn btn-success">useeffect</Link>
        <Link to="/home" className="btn btn-secondary">Home</Link>
        <Link to="/about" className="btn btn-dark">about</Link>
        <Link to="/contact" className="btn btn-success">contact</Link>
        <Link to="/mainapi" className="btn btn-warning">Main api page</Link>
        <Link to="/context" className="btn btn-info">context hooks</Link>
        <Link to="/task" className="btn btn-dark">useeffect task</Link>
        </div>
        <Outlet></Outlet>
        </>
    )
}
export default Mainpage;