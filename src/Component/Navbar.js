import React from 'react';
import './Style/Navbar.css';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className='navbar-container'>
      <nav className='navbar'>
        <ul className='navbar-ul'>
          <li className='navbar-li'>
            <Link to='/' className='nav-link'>Dashboard</Link>
          </li>
          <li className='navbar-li'>
            <Link to='/form' className='nav-link'>Referral Form</Link>
          </li>
          <li className='navbar-li'>
            <Link to='/status' className='nav-link'>Status</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
