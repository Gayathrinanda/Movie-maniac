import React from 'react'

import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className='navbar'>
        <h1>MovieManiac</h1>

         <div className="navbar_links">
          
            <a href='#popular'>popular{' '}</a>
            <a href="#top_rated">top_rated{' '}</a>
            <a href="#upcoming">upcoming{' '}</a>
         </div>
    </nav>
  )
}

export default Navbar