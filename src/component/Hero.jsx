import React from 'react'
import { useState, useEffect} from 'react'
function Hero() {
  const [count, setCount] = useState(0)


  useEffect(()=>{
    document.title = `count${count}`
  } ,[count])

  function addCount (){
    setCount(c => c + 1)
  }
  return (

    <div>
      <p>conunt: {count}</p>
      <button onClick={addCount}>add</button>
    </div>
  )
}

export default Hero
