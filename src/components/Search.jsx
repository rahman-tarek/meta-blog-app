import React from 'react'
import { useContext } from 'react';
import { FaSearch } from "react-icons/fa";
import { BlogContext } from '../context/BlogContext';
import { useState } from 'react';

const Search = () => {
    const { searchTerm, setSearchTerm } = useContext(BlogContext)
    const [search, setSearch] = useState('')

    // Get search value
    const handleChange = (e) => {
        setSearch(e.target.value)
    }

    // Store search value
    const handleSearch = () => {
        setSearchTerm(search);
    }
    return (
        <>
            <div>
                <div className='relative'>
                    <input
                        onChange={handleChange}
                        type="text"
                        className='bg-gray-100 py-1 px-4 rounded-full outline-none' />
                    <button
                        onClick={handleSearch}
                        className='absolute right-1 bg-secondary text-black p-2 rounded-full ml-2'><FaSearch /></button>
                </div>
            </div>
        </>
    )
}

export default Search