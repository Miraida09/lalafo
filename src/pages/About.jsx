import React, { useState } from 'react'

function About() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')
  const [active, setActive] = useState(false)
  const [color, setColor] = useState("")

  function change(event) {
    // console.log(event);
    setName(event.target.value)
  }
  function sendColor() {
    setColor(name)
    setName("")
  }
  return (
    <div>
      About
      <h2>{count}</h2>
      <button className='button-1' onClick={() => setCount(count + 1)}>Click +</button>
      <button className='button-2' onClick={() => setCount(count - 1)}>decrement-</button>
      <button className='button-3' onClick={() => setCount(0)}>zero 0</button>
      <hr />
      <input className='button-4' type="text" value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={sendColor}>Send</button>
      <h2>{name}</h2>
      <button onClick={() => setActive(!active ? "Open" : "Close")}>Open</button>
      <button onClick={() => setActive(false)}>Close</button>



      {active && <div className='box' style={{ backgroundColor: color }}></div>}
    </div>



  )
}

export default About
