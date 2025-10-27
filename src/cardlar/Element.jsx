import React from 'react'
import './Card.css'
const Element = (props) => {
  return (
    <div className='element'>
      <h1>{props.title}</h1>
      <img src={props.img} alt="" />
      <p>{props.edit} Edits</p>
      <p>{props.storage} Storage</p>
      <p>{props.pages} Pages</p>
      <p>{props.support} free support</p>
        <button className='btn'>Check it out</button>
    </div>
  )
}

export default Element
