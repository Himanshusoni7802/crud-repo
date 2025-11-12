

import { useSelector } from 'react-redux'

import {Routes,Route} from "react-router-dom"
import './App.css';
import Home from './components/Home';
import Create from './components/Create';
import Update from './components/Update';

function App() {
 
  

    


  return (
    <div>
        
        <Routes>
              <Route path="/" element={<Home/>} />

              <Route path='/create' element={<Create/>} />

              <Route path='/edit/:id' element={<Update />} />
        </Routes>

    </div>

  )
}

export default App
