import React, { useEffect, useState } from 'react'

function Fetch() {
    const [pokemon, setPokemon] = useState([])

    async function fetchData() {
      try{
          const response = await fetch("https://pokeapi.co/api/v2/pokemon")
          const result = await response.json()
          console.log(result.results)
          setPokemon(result.results)
      }
      catch(errors){
        console.error('error:', errors)
      }
    }
    useEffect(()=>{
fetchData()
    },[])
  return (
    <div>
      <h1>pokemon</h1>
      <ul>
        {pokemon.map((p, index)=>(
            <li key={index}>{p.name}</li>
       

        ))}

        {pokemon.map((pokemon,index)=>(
            <li  key={index}>{pokemon.url}</li>
        ))}
      </ul>
    </div>
  )
}

export default Fetch
