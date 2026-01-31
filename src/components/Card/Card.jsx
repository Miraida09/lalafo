import React from 'react'
import "./Card.css"

function Card({title, image}) {
    return (
        <div className='card'>
            <img src={image} alt="" />
            <h2>{title}</h2>
            
        </div>
    )
}

export default Card
