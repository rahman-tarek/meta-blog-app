import React from 'react';
import { Link } from 'react-router'
import authorImg from '../assets/author.png'
import Reveal from '../animation/Reveal';

const Banner = () => {
    return (
        <>
            <div className='container max-w-7xl mx-auto mt-10'>
                <Reveal>
                    <div className='container max-w-7xl mx-auto text-center pt-10'>
                        <h1 className='text-2xl md:text-4xl font-bold'>Meta Blog</h1>
                        <div className='mt-4 flex flex-wrap gap-4 justify-center items-center p-4'>
                            <Link to="/" className='py-1 px-3 rounded-full bg-gray-300 text-gray-700 font-semibold' >Home</Link>
                            <Link to="/add-blog" className='py-1 px-3 rounded-full bg-gray-300 text-gray-700 font-semibold'>Add New Blog</Link>
                            <Link to="/manage-blog" className='py-1 px-3 rounded-full bg-gray-300 text-gray-700 font-semibold'>Manage Blog</Link>
                        </div>
                    </div>
                </Reveal>
                <Reveal>
                    <div className='w-full h-80 md:min-h-[400px] bg-[url("/blog-0.png")] bg-cover bg-center bg-no-repeat relative mt-4' >
                        <div className='flex flex-col h-full justify-end p-4'>
                            <span className='max-w-30 bg-blue-700 text-center rounded-sm px-2 text-sm font-semibold text-white'>Category</span>
                            <h1 className="w-1/2 text-2xl md:text-3xl font-semibold my-2 text-white">Is the US-China TikTok deal done? Here's what you need to know</h1>
                            <div className='flex md:flex-row py-2 px-1 gap-2'>
                                <img src={authorImg} alt="Author" sizes='8' />
                                <div className='flex flex-wrap items-center gap-2'>
                                    <span className='text-sm text-white'>Trailer Willson</span>
                                    <span className='text-sm text-white'>October 20, 2025</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </>
    )
}

export default Banner