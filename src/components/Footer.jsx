import React from 'react'
import { Link } from 'react-router'
import Subscribe from './Subscribe'

const Footer = () => {
    return (
        <>
            <div className='container w-full py-4 bg-gray-100'>
                <div className='max-w-7xl mx-auto py-4 grid md:grid-cols-3 gap-4'>
                    {/* About */}
                    <div>
                        <h3 className='text-xl font-bold'>About</h3>
                        <p className='mt-2 text-gray-700'>We are dedicated to building innovative digital solutions that make life easier and businesses stronger. Our mission is to deliver high-quality products with creativity, efficiency, and a focus on user experience.</p>
                        <div className='mt-2'>
                            <p>Email: example@gmail.com</p>
                            <p>Phone: +8801790213896</p>
                        </div>
                    </div>
                    <div className='flex md:flex-row gap-8'>
                        {/* Quick Links */}
                        <div>
                            <h3 className='text-xl font-bold'>Quick Links</h3>
                            <ul className='mt-2'>
                                <li>
                                    <Link className='text-gray-800 font-semibold'>Home</Link>
                                </li>
                                <li>
                                    <Link className='text-gray-700 font-semibold'>About</Link>
                                </li>
                                <li>
                                    <Link className='text-gray-700 font-semibold'>Service</Link>
                                </li>
                                <li>
                                    <Link className='text-gray-700 font-semibold'>Projects</Link>
                                </li>
                                <li>
                                    <Link className='text-gray-700 font-semibold'>Blog</Link>
                                </li>
                            </ul>
                        </div>
                        {/* Category */}
                        <div>
                            <h3 className='text-xl font-bold'>Categories</h3>
                            <ul className='mt-2'>
                                <li>
                                    <Link className='text-gray-700 font-semibold'>Technology</Link>
                                </li>
                                <li>
                                    <Link className='text-gray-700 font-semibold'>Software</Link>
                                </li>
                                <li>
                                    <Link className='text-gray-700 font-semibold'>Tools</Link>
                                </li>
                                <li>
                                    <Link className='text-gray-700 font-semibold'>Travel</Link>
                                </li>
                                <li>
                                    <Link className='text-gray-700 font-semibold'>Web</Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    {/* Newsletter */}
                    <Subscribe />
                </div>
            </div>
        </>
    )
}

export default Footer