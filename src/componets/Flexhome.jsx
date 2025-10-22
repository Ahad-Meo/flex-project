import React, { useState } from 'react'

import Flexbody from './Flexbody'
import Navbar from './Navbar'
import Flexbody2 from './Flexbody2'

function Flexhome({cart}) {


  // const addcart=(product)=>{
  //   let updatecart = [...cart,product]
  //   setcart(updatecart)
  // }
  return (
    <div>
<Navbar cart={cart}/>
<Flexbody/>
<Flexbody2/>


    </div>
  )
}

export default Flexhome