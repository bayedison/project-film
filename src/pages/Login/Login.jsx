import React, { use, useState } from 'react'
import './Login.css'
import Logo from '../../assets/Logo.png'
import google from '../../assets/google-icon.png'
import eye from '../../assets/eye-off-icon.png'
import {login, signUp} from '../../firebase.js'


const Login = () => {
const [DaftarState, setDaftarState] = useState("Masuk")
const [MasukState, setMasukState] = useState("Daftar")
const name = useState("username")
const name2 = useState("Masukkan katasandi")
const name3 = useState("konfirmasi katasandi")

const [username, setName] = useState("");
// const [email, setEmail] = useState("");
const [kataSandi, setKataSandi] = useState("");

const user_auth = async (event)=>{
  event.preventDefault();
  if(MasukState==="Sign Up"){
    await login(username, kataSandi);
  } else {
    await DaftarState(username, kataSandi, kataSandi);
  }
}

  return (
    <div className='login'>
      <div className="login-form">
        <div className="image-container">
        <img src={Logo} alt="" />
        </div>
      <h1>{DaftarState}</h1>
      <p className='text-login'>Selamat datang kembali!</p>
      <form>
        <p>{name}</p>
        {MasukState==="Daftar"?
        <input value={username} onChange={(e)=>{setName(e.target.value)}} type="text" placeholder='Masukkan username'/>
        :<></>}

        {MasukState==="Daftar"?<p>{name2}</p>:<></>}

       <input value={kataSandi} onChange={(e)=>{setKataSandi(e.target.value)}} type="password" placeholder='Masukkan katasandi' />

        {DaftarState==="Daftar"?<p>{name3}</p>:<></>}

      {DaftarState==="Daftar"? <input value={kataSandi} onChange={(e)=>{setKataSandi(e.target.value)}} type="password" placeholder='Konfirmasi Kata sandi' />:<></>}


        <div className="form-help">
           <div className="form-switch">
            {DaftarState==="Masuk"?<p className='text-form-help'>Belum punya akun? <span onClick={()=>{setDaftarState("Daftar")}}>Daftar</span></p>:<p className='text-form-help'>sudah punya akun?<span onClick={()=>{setDaftarState("Masuk")}}> Masuk</span></p>
            }
          </div>
          </div>
          <div className="login-button">
            <button onClick={user_auth} type='submit' className='masuk-button'>{DaftarState}</button>
            <p className='text-center'>atau</p>
      <button className='masuk-google'>{DaftarState}
        <span> dengan google</span>
        <img src={google} className='icon-google' alt="" />
      </button>
            </div>
      </form>
      
      </div>
     </div>
  )
}

export default Login
