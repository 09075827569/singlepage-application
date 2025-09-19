import React from 'react'
import Hamburger from 'hamburger-react'
import {useState } from 'react'
// import { Link } from 'react-router-dom';
function HamburgerComponent(){
    const [open, setOpen] = useState(false);
  return (
    <div className=' text-[#030303] md:hidden leading-[40px] '>
     <Hamburger
     size={24}
     toggled={open}
     toggle={setOpen}
     />
    {open && <div className= ' bg-[#90a99e] rounded-[10px] w-[200px] text-center'>
        <ul className='p-[10px]  text-amber-50  md:hidden '>
        <li><a href="#">Home</a></li>
         <li><a href="#">Service</a></li>
          <li><a href="#">Page</a></li>
           <li><a href="#">Contact us</a></li>
            <li><a href="#">Login</a></li>
            {/* <li><Link to='/try'>FAQs</Link></li> */}
        </ul>
        </div>}
    </div>
  )
}

export default HamburgerComponent
