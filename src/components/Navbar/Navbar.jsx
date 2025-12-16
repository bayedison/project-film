import React, { useEffect, useRef } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import profile from '../../assets/profile.png'
import ArrowDown from '../../assets/ArrowDown.png'
import account from '../../assets/account.png'
import star from '../../assets/star.png'
import login from '../../assets/login-variant.png'

const Navbar = () => {

  const navRef = useRef();

  useEffect(()=>{
    window.addEventListener('scroll', ()=>{
      if(Window.scrollY >= 80){
        navRef.current.classlist.add('nav-dark')
      }else{
        navRef.current.classlist.remove('nav-dark')
      }
    })
  },[])

  return (
    <div ref={navRef} className='navbar'>
      <div className="navbar-left">
        <img src={logo} alt="" />
        <ul>
          <li>Series</li>
          <li>Film</li>
          <li>Daftar Saya</li>
        </ul>
      </div>
      <div className="navbar-right">
        <img src={profile} alt="" className="profile" />
        <div className="navbar-profile">
         <img src={ArrowDown} alt="" className="icons" />
         <div className="dropdown">
          <p><img src={account} alt="" />Profil Saya</p>
          <p><img src={star} alt="" />Ubah Premium</p>
          <p><img src={login} alt="" />Keluar</p>
         </div>
        </div>
        </div> 
    </div>
  )
}

export default Navbar
