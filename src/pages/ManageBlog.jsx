import React, { useEffect, useState } from 'react'
import { Link } from 'react-router';
import axios from 'axios'


const ManageBlog = () => {
    const [blogs, setBlogs] = useState([]);

    // Fetch data from server
    useEffect(() => {
        fetch('https://meta-blog-app-server.vercel.app/api/v1/blogs')
            .then(response => response.json())
            .then(data => setBlogs(data))
            .catch(error => console.log(error.message))
    }, [])

    // Delete blog
    const handleDelete = async (id) => {
        try {
            const response = await axios.delete(`https://meta-blog-app-server.vercel.app/api/v1/blogs/${id}`);
            console.log("Deleted")
            setBlogs(blogs.filter(blog => blog._id !== id))
        } catch (error) {
            console.log(error.message)
        }
    }

    return (
        <>
            <div className='container max-w-7xl mx-auto py-12 px-4'>
                <h2 className='text-2xl font-bold'>Manage blog</h2>
                <table className='table-auto border-collapse  w-full mt-4 shadow-md rounded-md'>
                    <thead className='p-4 bg-gray-200 text-sm font-bold text-center'>
                        <tr className=''>
                            <th className='px-4 py-2 rounded-tl-md'>Title</th>
                            <th>Author</th>
                            <th>Date</th>
                            <th className='px-4 py-2 rounded-tr-md'>Actions</th>
                        </tr>
                    </thead>
                    <tbody className=''>
                        {blogs.map((blog, index) => (
                            <tr key={index} className='border-b border-gray-200 '>
                                <td className='px-4 py-2'>{blog.name}</td>
                                <td >{blog.author.name}</td>
                                <td className='text-center'>{blog.createdAt}</td>
                                <td>
                                    <div className='flex flex-row justify-center items-center gap-2'>
                                        <Link
                                            to={`/blogs/${blog._id}`}
                                            className='px-2 py-1 outline-none rounded-md bg-blue-800 text-sm text-white font-semibold cursor-pointer'>View</Link>
                                        <Link
                                            to={`/blogs/edit/${blog._id}`}
                                            className='px-2 py-1 outline-none rounded-md bg-yellow-500 text-sm text-white font-semibold cursor-pointer'>Edit</Link>
                                        <button
                                            onClick={() => handleDelete(blog._id)}
                                            className='px-2 py-1 outline-none rounded-md bg-red-600 text-sm text-white font-semibold cursor-pointer'>Delete</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default ManageBlog