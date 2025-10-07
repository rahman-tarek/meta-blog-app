import React from 'react'

const InputField = ({ label, type, placeholder, id, register }) => {
    return (
        <div>
            <label htmlFor="name" className='block text-gray-700 text-sm font-semibold mb-2'>{label}</label>
            <input type={type}
                placeholder={placeholder}
                id={id}
                {...register}
                className='w-full text-gray-700 border border-gray-400 rounded-md px-4 py-1'
            />
        </div>
    )
}

export default InputField