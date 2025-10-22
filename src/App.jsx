import { useState } from 'react'
  <link href="/src/style.css" rel="stylesheet"></link>
import './App.css'

import { Route,Routes } from 'react-router-dom'
import Flexhome from './componets/Flexhome'
import Register from './componets/Register'
import Login from './componets/Login'

import Navbar2 from './componets/Navbar2/Navbar2'
import Store from './componets/Navbar2/Store'
import Products from './componets/Navbar2/Products'
import Create from './componets/Navbar2/Create'
import Logout from './componets/Navbar2/Logout'

import Editform from './componets/Navbar2/Editform'

function App() {
  const [cart,setcart]= useState([])
 const addcart=(product)=>{
    let updatecart = [...cart,product]
    setcart(updatecart)
  }
  return (
    <>
   <Routes>
  <Route path='/' element={<Flexhome cart={cart} />} />
  <Route path='/register' element={<Register />} />
  <Route path='/login' element={<Login />}/>
 
    <Route path='/store' element={<Store />}> 
    <Route index element={<Products addcart={addcart}/>} />
    <Route path='create' element={<Create/>}/>
    <Route path='edit/:id' element={<Editform/>}/>
    <Route path='logout' element={<Logout/>}/>
    
     </Route>
      {/* ye /login/store banega */}

</Routes>


    </>
  )
}

export default App
