import React from 'react'
import Banner from '../components/Banner'
import { Link } from 'react-router'
import BlogLists from '../components/BlogLists'
import NewsLetter from '../components/NewsLetter'

const Home = () => {
    return (
        <div className='w-full'>
            <Banner />
            <BlogLists />
            <NewsLetter />
        </div>
    )
}

export default Home