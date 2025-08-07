import React from 'react'
import Form from './components/form'
import FormExample from './components/formexample'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Home from './views/Home'
import About from './views/About'
import Navbar from './components/Navbar'
import PageNotFound from './views/PageNotFound'
function App1() {
  return (
    <Router>
        <Navbar/>
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='*' element={<PageNotFound/>}/>
            <Route path='/about' element={<About/>}/>

        </Routes>
    </Router>
    // <div>
    //   {/* <FormExample /> */}
    // </div>
  )
}

export default App1
