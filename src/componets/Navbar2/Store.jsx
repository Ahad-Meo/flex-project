import React from 'react'
import Navbar2 from './Navbar2'
import { Outlet } from 'react-router-dom'

function Store() {
  return (
    <div>
        <h1></h1>
       <Navbar2/>
       <Outlet/>


    </div>
  )
}

export default Store