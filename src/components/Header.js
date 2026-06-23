import React from 'react'
import { Link } from 'react-router-dom'
import { Navigate,useNavigate } from 'react-router-dom'
import Home from './Home';
import About from './About';


function Header() {
    const Navigate = useNavigate();
    return (
        <div>
        <div className='bg-blue-800 text-white flex justify-between  p-5 px-10 font-bold  '>

            <Link to = "/home">Home</Link>
            <p onClick={() => Navigate('/About')}>About</p>
            <p>Contact</p>
            <p>Delivery</p>


        </div>
        <Home/>
        <About/>
        
        </div>
    )
}

export default Header