import React from 'react'
import gif from "../assets/contact-animation.gif"
import ContactForm from '../components/ContactForm'


const Contact = () => {
    return (
        <>
            <div className='pt-8 mt-4'>
                <div className='container max-w-7xl mx-auto '>
                    <h1 className='text-xl md:text-3xl font-bold py-4 text-center'>Get in Touch</h1>
                    <div className='grid grid-cols-1 md:grid-cols-2 items-center gap-4 mt-4   '>
                        <div>
                            <div className='py-2'>
                                <img src={gif} alt="" className='w-44' />
                            </div>
                            <div>
                                <h2>Contact Information</h2>
                                <p>Feel free to contact with me and the informations are below here:</p>
                                <p className='text-gray-700'><span className='text-black font-bold'>Address:</span> 123 Main Street, Dhaka, Bangladesh</p>
                                <p className='text-gray-700'><span className='text-black font-bold'>Phone:</span> +880 1234-567890</p>
                                <p className='text-gray-700'><span className='text-black font-bold'>Email:</span> info@example.com</p>
                            </div>
                        </div>
                        {/* Contact form */}
                        <ContactForm />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Contact