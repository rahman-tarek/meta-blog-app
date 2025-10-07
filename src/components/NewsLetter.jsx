import React from 'react'
import image from '../assets/news-letter.png'
import Reveal from '../animation/Reveal'

const NewsLetter = () => {
    return (
        <>
            <Reveal>
                <div className='container max-w-7xl mx-auto mt-10 mb-10 rounded-md bg-no-repeat bg-cover bg-center' style={{ backgroundImage: `url(${image})` }}>
                    <div className='py-12 h-full bg-black/40 flex flex-col items-center justify-center text-center'>
                        <p className='text-xl text-white'>Stay Updated With Our Newsletter</p>
                        <p className='w-1/3 my-4 text-white'>Join our community and never miss an update! Get the latest news, product launches, and exclusive offers delivered straight to your inbox. Be the first to know what's new and exciting.</p>
                        <button className='px-4 py-1 mt-2 outline-none bg-white rounded-full text-gray-700 text-sm font-semibold'>Sign Up</button>
                    </div>
                </div>
            </Reveal>
        </>
    )
}

export default NewsLetter