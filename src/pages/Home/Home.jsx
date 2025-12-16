import React from 'react'
import './Home.css'
import Navbar from '../../components/Navbar/Navbar'
import banner from '../../assets/banner.png'
import information from '../../assets/information-outline.png'
import volume from '../../assets/volume-off.png'
import TittleCards from '../../components/TittleCards/TittleCards'
import Footer from '../../components/Footer/Footer'



const Home = () => {
  return (
    <div className='home'>
      <Navbar/>
      <div className="hero">
        <img src={banner} alt="" className='banner-img'/>
        <div className="hero-caption">
          <h1>Duty After School</h1>
          <p>Sebuah benda tak dikenal mengambil alih dunia. Dalam keputusasaan, Departemen Pertahanan mulai merekrut lebih banyak tentara, termasuk siswa sekolah menengah. Mereka pun segera menjadi pejuang garis depan dalam perang.</p>
          <div className="hero-button">
           <button className='btn'>Mulai</button>
            <button className='btn dark-btn'><img src={information} alt="" />Selengkapnya</button>
            <div className="btn-age-volume">
           <button className='btn-age'>18+</button>
           <button className='btn-volume'><img src={volume} alt="" /></button>
            </div>
          </div>
        </div>
      </div>
          <TittleCards/>
      <div className="more-cards">
          <TittleCards tittle={"Top Rating Film dan series Hari ini"} category={"top_rated"}/>
          <TittleCards  tittle={"Film Trending"} category={"popular"}/>
          <TittleCards  tittle={"Rilis Baru"} category={"upcoming"}/>
      </div>
      <Footer/>
    </div>
  )
}

export default Home
