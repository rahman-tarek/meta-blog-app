import React from 'react'

const Subscribe = () => {
    return (
        <>
            <div className='p-6 rounded-md bg-white flex flex-col items-center gap-2'>
                <p className='text-lg text-black font-semibold'>Weekly Newsletter</p>
                <p className='text-md text-gray-700'>Stay Updated With Our Newsletter</p>
                <input type="text" name="" id="" placeholder='Email' className='w-full px-2 py-1 outline-none bg-gray-100 rounded-md' />
                <button className='w-full px-4 py-1 bg-blue-800 outline-none rounded-md text-white'>Subscribe</button>
            </div>
        </>
    )
}

export default Subscribe