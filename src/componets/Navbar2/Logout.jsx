import React, { useEffect } from 'react'
import Authcontext from '../../context/Authcontext'
import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
function Logout() {
    const {logout} = useContext(Authcontext)
    const Navigator = useNavigate()
    useEffect(()=>{
      const result = logout()
    if(result.status =="OK"){
      Navigator("/")
    }
    },[])
  return (
    <div>Logout</div>
  )
}

export default Logout