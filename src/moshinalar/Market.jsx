import React from 'react'
import Car from './car.jsx'
import './market.css'

import { mers , BMW, Tesla } from './baza.js'


const Market = () => {
  return (
    <div className='main'>
         <div className="mersades">
        <h1 className='title'>Mersades Market</h1>
            <div className="mers">
        
          {mers.map(s=>{
             return       <div className="card">
              
                <div className="text">
                    <img src={s.rasmi} alt="" />
                  <h1 className='modeli'>{s.modeli}</h1>
                  <h1 className='yili'>{s.yili}</h1>
                  <h1 className='narxi'>{   s.narxi}</h1>
                  <button className="btn">buy</button>
                </div>
            </div>
          })}
          {/* <img src={rasm1} alt="" /> */}
         </div>
         </div>

  <div className="mersades">
        <h1 className='title'>BMW Market</h1>
            <div className="mers">
        
          {BMW.map(s=>{
             return       <div className="card">
              
                <div className="text">
                    <img src={s.rasmi} alt="" />
                  <h1 className='modeli'>{s.modeli}</h1>
                  <h1 className='yili'>{s.yili}</h1>
                  <h1 className='narxi'>{   s.narxi}</h1>
                  <button className="btn">buy</button>
                </div>
            </div>
          })}
          {/* <img src={rasm1} alt="" /> */}
         </div>
         </div>

         <div className="mersades">
        <h1 className='title'>Tesla Market</h1>
            <div className="mers">
        
          {Tesla.map(s=>{
             return       <div className="card">
              
                <div className="text">
                    <img src={s.rasmi} alt="" />
                  <h1 className='modeli'>{s.modeli}</h1>
                  <h1 className='yili'>{s.yili}</h1>
                  <h1 className='narxi'>{   s.narxi}</h1>
                  <button className="btn">buy</button>
                </div>
            </div>
          })}
          {/* <img src={rasm1} alt="" /> */}
         </div>
         </div>

        </div>
  )
}

export default Market
