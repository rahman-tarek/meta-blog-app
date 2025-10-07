import React from 'react'
import OurTeam from '../components/OurTeam'
import NewsLetter from '../components/NewsLetter'

const About = () => {
    return (
        <>
            <div className='container max-w-7xl mx-auto mt-10'>
                <div>
                    <h1 className='text-xl md:text-4xl font-bold text-center'>About Us</h1>
                    <p className='text-gray-700 text-center mt-8'>We are dedicated to creating innovative, efficient, and user-focused digital solutions. Our mission is to bridge the gap between ideas and execution by building applications that are both powerful and intuitive. With expertise in modern web technologies, we strive to deliver products that help businesses grow and individuals succeed in the digital world.</p>
                    {/* Mission */}
                    <div className='flex md:flex-row justify-between items-top gap-12 mt-10 py-12'>
                        <div className='w-1/2 flex flex-col gap-4'>
                            <h2 className='text-xl md:text-2xl font-bold'>Our Mission</h2>
                            <p className='text-gray-700 mt-2'>Our mission is to create simple, powerful, and user-friendly digital solutions that make life easier. We believe technology should not only solve problems but also inspire creativity and growth.</p>
                            <p className='text-gray-700 mt-2'>We are committed to continuous learning, innovation, and delivering value through every project we build. By combining modern tools with thoughtful design, we aim to empower people and businesses to succeed in the digital age.</p>
                        </div>
                        <div className='w-1/2'>
                            <img src="https://www.slideteam.net/media/catalog/product/cache/1280x720/w/e/web_design_services_company_profile_our_mission_and_vision_statement_ppt_pictures_slide01.jpg" alt=""
                                className='w-full md:h-72 rounded-md hover:scale-105 transition-all duration-200' />
                        </div>
                    </div>
                    {/* Vission */}
                    <div className='grid md:grid-cols-2 gap-12 mt-10 py-12'>
                        <div className='flex flex-col gap-4 order-1 md:order-2'>
                            <h2 className='text-xl md:text-2xl font-bold'>Our Vission</h2>
                            <p className='text-gray-700 mt-2'>Our mission is to create simple, powerful, and user-friendly digital solutions that make life easier. We believe technology should not only solve problems but also inspire creativity and growth.</p>
                            <p className='text-gray-700 mt-2'>We are committed to continuous learning, innovation, and delivering value through every project we build. By combining modern tools with thoughtful design, we aim to empower people and businesses to succeed in the digital age.</p>
                        </div>
                        <div className='order-2 md:order-1'>
                            <img src="https://www.slideteam.net/media/catalog/product/cache/1280x720/w/e/web_design_services_company_profile_our_mission_and_vision_statement_ppt_pictures_slide01.jpg" alt=""
                                className='w-full md:h-72 rounded-md hover:scale-105 transition-all duration-200' />
                        </div>
                    </div>
                    {/* Our Team */}
                    <OurTeam />
                    {/* News Letter */}
                    <NewsLetter />
                </div>
            </div>
        </>
    )
}

export default About