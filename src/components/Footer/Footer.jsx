import React from 'react'
import './Footer.css'
import logo_icon from '../../assets/logo.png'

const footer = () => {
  return (
    <div className='footer'>
      <div className="footer-icons">
        <div>
     <img src={logo_icon} alt="" />
        <p className='copyright-text'>@2023 Chill All Rights Reserved.</p>
        </div>
       <ul>
        <p>genre</p>
        <li>Aksi</li>
        <li>Anak-anak</li>
        <li>Anime</li>
        <li>Britania</li>
        <li>Drama</li>
        <li>Fantasi Ilmiah & Fantasi</li>
        <li>Kejahatan</li>
        <li>KDrama</li>
        <li>Komedi</li>
        <li>Petualangan</li>
        <li>Perang</li>
        <li>Romantis</li>
        <li>Sains & Alam</li>
        <li>Thriller</li>
      </ul>
       <div className="footer-faq">
        <p>bantuan</p>
        <li>FAQ</li>
        <li>Kontak Kami</li>
        <li>Privasi</li>
        <li>Syarat & Ketentuan</li>
     
       </div>
       
        </div>

        </div>
    
  )
}

export default footer
