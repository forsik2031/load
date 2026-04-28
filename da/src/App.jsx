import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {


  return (
    <>
     <header>
      <nav>
        <ul className='ula'>
          <li><img src="./Logo.png" alt="" /></li>
          <li>
            <ul className='aaa'>
              <li><a href="#">Home</a></li>
              <li><a href="#">Service</a></li>
              <li><a href="#">Feature</a></li>
              <li><a href="#">Product</a></li>
              <li><a href="#">Testimonial</a></li>
              <li><a href="#">FAQ</a></li>
            </ul>
          </li>
          <li>
            <ul className='ba'>
              <li><button className='btn1'>Login</button></li>
              <li><button className='btn2'>Sign up</button></li>
            </ul>
          </li>
        </ul>
      </nav>
      <div className='adad'> 
        <div>
          <h1 className='text1'>Lessons and insights <p className='green'> from 8 years</p></h1>
          <p className='text2'>Where to grow your business as a photographer: site or social media?</p>
          <button className='btn2'>Register</button>
        </div>
        <div>
          <img src="./Illustration.png" alt="" />
        </div>
      </div>
      <div>

      </div>
     </header>
    </>
  )
}

export default App
