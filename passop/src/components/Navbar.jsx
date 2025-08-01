import React from 'react'

const Navbar = () => {
    return (
        <nav className='bg-slate-800 text-white '>
            <div className='justify-between px-4 py-5 h-14 flex items-center mycontainer'>
                <div className='font-bold text-2xl'>
                    <span className='text-green-500'>&lt;</span>
                    Pass
                    <span className='text-green-500'>OP/&gt;</span>
                </div>
                {/* <ul>
                    <li className=' flex gap-4'>
                        <a className='hover:font-bold' href="/">Home</a>
                        <a className='hover:font-bold' href="/">About</a>
                        <a className='hover:font-bold' href="/">Contact</a>
                    </li>
                </ul> */}
                <button className='text-white bg-green-700 flex items-center h-[40px] rounded-full ring-white ring-2 '>
                    <img className='invert p-2 w-13' src="icons/github.png" alt="" />
                   <span className='font-bold px-2'> Github</span>
                    </button>
            </div>
        </nav>
    )
}

export default Navbar
