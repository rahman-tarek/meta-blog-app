import React from 'react'

const OurTeam = () => {
    const ourTeam = [
        {
            "name": "Tarek Rahman",
            "image": "https://randomuser.me/api/portraits/men/32.jpg",
            "designation": "Frontend Developer"
        },
        {
            "name": "Ayesha Karim",
            "image": "https://randomuser.me/api/portraits/women/45.jpg",
            "designation": "UI/UX Designer"
        },
        {
            "name": "Rahul Chowdhury",
            "image": "https://randomuser.me/api/portraits/men/67.jpg",
            "designation": "Backend Developer"
        },
        {
            "name": "Nusrat Jahan",
            "image": "https://randomuser.me/api/portraits/women/28.jpg",
            "designation": "Project Manager"
        }
    ]

    return (
        <>
            <div className='py-8'>
                <h1 className='py-4 text-xl md:text-4xl font-bold text-center'>Our Team</h1>
                <div className='p-8 mt-10 flex md:flex-row justify-between items-center gap-4 rounded-md shadow-sm'>
                    {
                        ourTeam.map((member, index) => (
                            <div key={index} className='p-4 flex flex-col justify-center items-center bg-white rounded-md shadow-md'>
                                <img src={member.image} alt="" className='rounded-full w-20 h-20' sizes='5' />
                                <h2 className='font-bold mt-2'>{member.name}</h2>
                                <h3 className='text-gray-700 font-bold'>{member.designation}</h3>
                            </div>
                        ))
                    }
                </div>
            </div>
        </>
    )
}

export default OurTeam