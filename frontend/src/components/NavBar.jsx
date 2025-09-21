import React from 'react'
import { NavLink } from 'react-router-dom'

function NavBar() {
  return (
    <>
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
    <a className="navbar-brand" href="#">Products</a>
    <div className="collapse navbar-collapse" id="navbarNav">
     
        
    <NavLink  to="/">Products</NavLink>
    <NavLink  to="/addProduct">Add Products</NavLink>
       
      
    </div>

</nav>
    </>
  )
}

export default NavBar