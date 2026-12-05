import React from 'react'

export default function App() {



  let processor = "amd ryzen"
  let image = "https://m.media-amazon.com/images/I/71hZfMZNZuL.jpg"
  let price = 5400
  return (
    <div>
<div className="card">
  <img src= {image} alt="" />
  <h2>{processor}</h2>
  <p>price: {price}</p>
</div>
    </div>
  )
}
