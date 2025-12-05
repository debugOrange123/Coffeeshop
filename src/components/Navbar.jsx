import React from 'react'
import {Link} from 'react-router-dom';

const Navbar = () => {
  return (
    <div>
      <nav id='navbar'>
        <ul id='nav-links'>
            <li><Link to='/'>Home</Link></li>
             <li><Link to='/newCars'>New Cars</Link></li>
              <li><Link to='/preOwnedCars'>Pre-Owned Cars</Link></li>

               <li className='menu-item'>Services
               <ul className='dropdown'>
                <li>Serive calculator</li>
               <li>Book a service</li>
               <li>Roadside Assistance</li>
               </ul>
               
                </li>

                <li><Link to='/finance'>Finance & Offers</Link></li>
                 <li><Link to='/explore'>Explore</Link></li>
                  <li><Link to='/contactUs'>Contact Us</Link></li>
                   <li><Link to='/buyNow'>Buy Now</Link></li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
