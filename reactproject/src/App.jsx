

import './App.css'
import First from './components/first'
import Form from './components/form'
import Useeffecthook from './useeffect/useeffecthook'
import {BrowserRouter,Route,Routes} from "react-router-dom";
import Home from './Nestedrouting/Home';
import About from './Nestedrouting/About';
import Contact from './Nestedrouting/Contact';

import Mainpage from './main page/mainpage';
import Mainapi from './Apicalling/mainapi';
import Post from './Apicalling/post';
import Get from './Apicalling/get';
import Put from './Apicalling/put';
import Deletes from './Apicalling/delete';
import Maincontent from './contexthooks/maincontent';
import Task from './task/task';

function App() {
  

  return (
    <>
    <BrowserRouter>
    <Routes>
      
       <Route path='/' element={<Mainpage></Mainpage>}>
      <Route path="home" element={<Home></Home>}></Route>
      <Route path="about" element={<About></About>}></Route>
      <Route path='contact' element={<Contact></Contact>}></Route>
      </Route>
      <Route path='/useeffect' element={<Useeffecthook></Useeffecthook>} >  </Route>
      <Route path='task' element={<Task></Task>}></Route>
    

      <Route path='/mainapi' element={<Mainapi></Mainapi>}>
      <Route path='post' element={<Post></Post>}></Route>
      <Route path='get' element={<Get></Get>}></Route>
      <Route path='put' element={<Put></Put>}></Route>
      <Route path="delete" element={<Deletes></Deletes>}></Route>
      </Route>
      <Route path='/context' element={<Maincontent></Maincontent>}></Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App;
