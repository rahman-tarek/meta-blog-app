import React, { useState } from 'react'

const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: ""
    })

    // Get form data 
    const handleForm = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => (
            {
                ...prev,
                [name]: value
            }
        ))
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);

    }
    return (
        <>
            <div>
                <form action="" className='flex flex-col gap-2'
                    onSubmit={handleSubmit}
                >
                    <div className='flex flex-col gap-1'>
                        <label htmlFor="name" className='font-semibold'>Name</label>
                        <input type="text"
                            placeholder='Your Name'
                            value={formData.name}
                            name="name"
                            onChange={handleForm}
                            className='text-gray-700 border border-gray-400 rounded-md px-4 py-1'
                        />
                    </div>
                    <div className='flex flex-col gap-1'>
                        <label htmlFor="name" className='font-semibold'>Email</label>
                        <input type="text"
                            placeholder='Your Email'
                            value={formData.email}
                            name="email"
                            onChange={handleForm}
                            className='text-gray-700 border border-gray-400 rounded-md px-4 py-1'
                        />
                    </div>
                    <div className='flex flex-col gap-1'>
                        <label htmlFor="phone" className='font-bold'>Phone</label>
                        <input type="text"
                            placeholder='Your Phone'
                            value={formData.phone}
                            name="phone"
                            onChange={handleForm}
                            className='text-gray-700 border border-gray-400 rounded-md px-4 py-1'
                        />
                    </div>
                    <div className='flex flex-col gap-1'>
                        <label htmlFor="name" className='font-bold'>Name</label>
                        <textarea type="text"
                            placeholder='Your Message'
                            value={formData.message}
                            name="message"
                            onChange={handleForm}
                            className='text-gray-700 border border-gray-400 rounded-md px-4 py-1'
                        />
                    </div>
                    <button className='w-full px-2 py-1 mt-2 outline-none bg-blue-800 text-white font-bold rounded'>Submit</button>
                </form>
            </div>
        </>
    )
}

export default ContactForm