import React, { useEffect, useState } from 'react'
import Blog from './Blog';
import { useContext } from 'react';
import { BlogContext } from '../context/BlogContext';

const BlogLists = () => {
    const [blogs, setBlogs] = useState([]);
    const [showBlogs, setShowBlogs] = useState(6);
    const { searchTerm } = useContext(BlogContext)

    useEffect(() => {
        fetch('https://meta-blog-app-server.vercel.app/api/v1/blogs')
            .then((response) => response.json())
            .then(data => setBlogs(data))
            .catch(error => console.log(error.message))
    }, [])
    console.log(blogs)
    // Filtering based on search term
    const filteredBlogs = blogs?.filter(blog =>
        (blog.title || "").toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase()) ||
        blog.description.toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase()) ||
        blog.author.name.toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase())
    )

    // Increase blog display
    const handleShowBlog = () => {
        setShowBlogs(prev => prev + 3);
    }
    return (
        <>
            <div className='container max-w-7xl mx-auto py-8'>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8'>
                    {
                        filteredBlogs.slice(0, showBlogs).map((blog, index) => (

                            <Blog key={index} blog={blog} />

                        ))
                    }
                </div>
                {
                    showBlogs < filteredBlogs.length &&
                    (
                        <div className='py-4 flex justify-center items-center mt-4'>
                            <button
                                onClick={handleShowBlog}
                                className='outline-none bg-blue-800 rounded-full px-4 py-1 text-white font-semibold cursor-pointer'
                            >View More</button>
                        </div>
                    )
                }
            </div>
        </>
    )
}

export default BlogLists