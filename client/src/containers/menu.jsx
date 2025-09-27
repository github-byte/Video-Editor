import React from 'react';

const Menu = () => {
    return(
    <div className='bg-black w-80 items-center'>
        <ul className='space-x-4 ml-auto p-4'>
            <li className='text-white hover:text-gray-300 cursor-pointer'>Home</li>
            <li className='text-white hover:text-gray-300 cursor-pointer'>About</li>
            <li className='text-white hover:text-gray-300 cursor-pointer'>Contact</li>
        </ul>
    </div>);
}

export default Menu;