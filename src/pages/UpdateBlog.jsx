import React from 'react'
import InputField from '../components/InputField'
import TextArea from '../components/TextArea'
import { useForm } from "react-hook-form"
import axios from 'axios'
import { useNavigate, useParams } from 'react-router'
import { useEffect } from 'react'

const UpdateBlog = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        watch,
        reset,
        setValue,
        formState: { errors },
    } = useForm()

    // Set value in input box
    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const response = await axios.get(`https://meta-blog-app-server.vercel.app/api/v1/blogs/${id}`)
                const blog = response.data.blog;
                console.log(blog)
                setValue('title', blog.name);
                setValue('description', blog?.description);
                setValue('blogImage', blog?.image);
                setValue('authorName', blog?.author?.name);
                setValue('authorImage', blog?.author?.image);

            } catch (error) {
                console.log(error.message)
            }
        }
        fetchBlog();
    }, [])

    const onSubmit = async (data) => {

        const blog = {
            name: data.title,
            description: data.description,
            image: data.blogImage,
            author: {
                name: data.authorName,
                image: data.authorImage
            },
            date: new Date()
        }
        try {
            const response = await axios.put(`https://meta-blog-app-server.vercel.app/api/v1/blogs/${id}`, blog);
            if (response.status == 200) {
                reset();
                navigate('/')
            }
        } catch (error) {
            console.log(error.message)
        }

    }

    return (
        <>
            <div className='container max-w-7xl mx-auto py-12 px-4'>
                <h2 className='text-2xl font-bold text-center'>Update Blog</h2>

                {/* Form */}
                <div className='bg-white max-w-3xl mx-auto p-8 rounded-lg shadow-md mt-4'>
                    <form action=""
                        onSubmit={handleSubmit(onSubmit)}
                        className='space-y-4'>
                        <InputField
                            label="Title"
                            type="text"
                            placeholder="Blog Title"
                            id="title"
                            register={register("title", { required: true })}
                        />
                        <TextArea
                            label="Description"
                            type="text"
                            placeholder="Blog Description"
                            id="description"
                            register={register("description", { required: true })}
                        />
                        <InputField
                            label="Author Name"
                            type="text"
                            placeholder="Author Name"
                            id="authorName"
                            register={register("authorName", { required: true })}
                        />
                        <InputField
                            label="Author Image"
                            type="text"
                            placeholder="Author Image URL"
                            id="authorImage"
                            register={register("authorImage", { required: true })}
                        />
                        <InputField
                            label="Blog Image"
                            type="text"
                            placeholder="Blog Image URL"
                            id="blogImage"
                            register={register("blogImage", { required: true })}
                        />
                        <div>
                            <button className='w-full py-2 outline-none rounded-md bg-blue-800 text-white text-sm font-semibold cursor-pointer'>Update</button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default UpdateBlog