import React, { useState } from 'react'
import './sort.css'
import { data } from '../Data'
import User from '../user/User'

function Sort() {
  const [age, setAge] = useState()

  function renderAge() {
    switch (age) {
      case 1:
        const age1 = data.filter((el) => el.age <= 18)
        return age1.map((el, index) => <User key={index} data={el} />)

      case 2:
        const age2 = data.filter((el) => el.age > 20 && el.age < 50)
        return age2.map((el, index) => <User key={index} data={el} />)

      case 3:
        return data.map((el, index) => <User key={index} data={el} />)

      default:
        return ''
    }
  }

  return (
    <div className='container'>
      <div className='group'>
        <button className='btn' onClick={() => setAge(3)}>All</button>
        <button className='btn' onClick={() => setAge(1)}>-18</button>
        <button className='btn' onClick={() => setAge(2)}>+20 & -50</button>
      </div>

      <div className='box'>
        {renderAge()}
      </div>
    </div>
  )
}

export default Sort
