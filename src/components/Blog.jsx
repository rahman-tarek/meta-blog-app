import React from 'react'
import { Link } from 'react-router';
import Reveal from '../animation/Reveal';

const Blog = ({ blog }) => {
    const { _id, name, description, image, author, date } = blog;
    return (
        <>
            <Reveal>
                <div>
                    <div className='p-4 rounded-md shadow-md'>
                        <Link to={`/blogs/${blog?._id}`}>
                            <img src={image} alt="Thumbnail" className='w-full h-48 object-cover mb-4 hover:scale-105 transition-all duration-200 cursor-pointer rounded-md' />
                        </Link>
                        <div>
                            <p className='inline-block text-gray-700 font-semibold px-2 py-1 rounded-md bg-gray-100'>Technology</p>
                            <Link to={`/blogs/${blog?._id}`}>
                                <p className='py-2 text-xl font-semibold text-gray-800 hover:text-blue-700 cursor-pointer'>{`${name}`}</p>
                            </Link>
                            <p className='py-2 text-gray-700'>{`${description.substring(0, 150)}...`}</p>
                        </div>
                        <div className='py-2 flex items-center gap-4'>
                            <img src={author.image} alt="" sizes='10' className='w-10 h-10 rounded-full' />
                            <div className='flex flex-col items-left gap-1 text-sm text-gray-600'>
                                <span>{author.name}</span>
                                {date ? <span>{date}</span> : <span>{new Date().toLocaleDateString()}</span>}
                            </div>
                        </div>
                    </div>
                </div>
            </Reveal>
        </>
    )
}

export default Blog