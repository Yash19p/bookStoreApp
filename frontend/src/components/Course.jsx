import React from 'react'
import list from '../../public/list.json'
import Card from './Card'
import {Link} from 'react-router-dom'

const Course = () => {
    
  return (
    <>
    <div className='max-w-screen-2xl container mx-auto md:px-20 px-4'>
      <div className='mt-28 items-center justify-center text-center'>
        <h1 className='text-2xl md:text-4xl'>
            We're delighted to have you{" "}
            <span className='text-pink-600'> Here! :)</span>
            </h1>
            <p className='mt-12'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. 
            Modi, nobis distinctio doloremque asperiores expedita est. 
            Nihil dolorem non doloribus maiores delectus, fuga consequuntur quasi vel, 
            sed modi omnis dicta culpa.
            </p>
           <Link to="/">
           <button className='mt-6 bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300'>
            Back</button>
           </Link>
      </div>
      <div className='mt-12 grid grid-cols-1 md:grid-cols-3'>
        {list.map((item)=> (
            <Card key={item.id} item={item}/>
        ))}
      </div>
    </div>
    </>
  )
}

export default Course
