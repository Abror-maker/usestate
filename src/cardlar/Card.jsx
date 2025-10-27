import React from 'react'
import img1 from './page.svg'
import img2 from './cloud.svg'
import img3 from './Star.svg'
import Element from './Element.jsx'
const Card = () => {
  return (
    <div className='cards' >
      <Element title="Standart" img={img1} edit="5" storage="10GB" pages="3" support="1 Hour"/>
      <Element title="Expert" img={img2} edit="5" storage="10GB" pages="3" support="1 Hour"/>
      <Element title="Elite" img={img3} edit="5" storage="10GB" pages="3" support="1 Hour"/>
    </div>
  )
}
  
export default Card
