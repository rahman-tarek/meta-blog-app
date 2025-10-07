import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import { useParams } from 'react-router';
import axios from 'axios';

const BlogDetails = () => {
    const [blogs, setBlogs] = useState(null);
    const [loading, setLoading] = useState(true)
    const { id } = useParams();

    // Fetch all blogs
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get(`https://meta-blog-app-server.vercel.app/api/v1/blogs/${id}`)
                setBlogs(response.data.blog);
                setLoading(false);
            } catch (error) {
                console.log(error.message)
            }
        }
        fetchData();
        window.scrollTo(0, 0);
    }, [])
    console.log(blogs)
    if (loading) return <div>Loading</div>
    return (
        <>
            <div className='container max-w-7xl mx-auto py-12 px-4'>
                <h1 className='text-3xl font-bold'>{blogs.name}</h1>
                <div className='flex flex-row items-center gap-4 py-4'>
                    <img src={blogs.author.image} alt="author" className='w-10 h-10 rounded-full' />
                    <div>
                        <p className='text-gray-700 text-sm'>{blogs.author.name}</p>
                        <p className='text-gray-700 text-sm'>{blogs.createdAt}</p>
                    </div>
                </div>
                <div className='py-2'>
                    <img src={blogs.image} alt="blogsImage" className='w-full' />
                </div>
                <div>
                    <p className='mt-2 text-gray-700 text-lg'>{blogs.description}</p>
                </div>
            </div>
        </>
    )
}

export default BlogDetails;