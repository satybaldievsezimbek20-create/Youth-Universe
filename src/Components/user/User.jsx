import React from 'react'
import './user.css'

function User({ data }) {
  return (
    <div className='block'>
      <img src={data.img} alt={data.name} className='img' />
      <div>{data.name}</div>
      <div>{data.age}</div>
    </div>
  )
}

export default User
