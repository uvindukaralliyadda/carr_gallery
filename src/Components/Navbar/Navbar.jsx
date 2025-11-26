import React, {useState} from 'react'
import './Navbar.css'
import Logo from '../../assets/Logo Car.jpg'

const Navbar = () => {

  const [open, setOpen] = useState(false)
  
  return (
    <div className='nav'>
      <div className='nav-logo'>
        <img src={Logo} alt="Logo" className="logo-image" />
      </div>

       {/* Hamburger for mobile */}
      <div className='nav-toggle' onClick={() => setOpen(!open)}>
        ☰
      </div>

      <ul className={`nav-menu ${open ? 'nav-menu-open' : ''}`}>
        <li>Home</li>
        <li>Listings</li>
        <li>About</li>
        <li className='nav-contact'>Contact</li>
      </ul>
    </div>
  )
}

export default Navbar
