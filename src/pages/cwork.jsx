import { useState } from "react"

// import Hero from '../component/Hero'
function Clicker () {
const [count , setCount] = useState(0)

const handleAddition = () =>{
    setCount(count + 1)
}
const handleSub = ()=>{
    setCount(count - 1)
}
const handleReset  = () =>{
    setCount(0)
}
return(
    <div className="flex justify-center text-center mt-[100px]">
         <div className="text-center m-[20px]">
             <p className="text-[70px]">{count}</p>
        <button onClick={handleAddition} className="w-[200px] bg-[#ba8be1] rounded-[20px] h-[50px] cursor-pointer active:bg-amber-700 text-[30px]">+</button>
        <button onClick={handleReset} className="w-[200px] bg-[#e8f4ff] rounded-[20px] h-[50px] cursor-pointer active:bg-amber-300 text-[30px]">Reset</button>
        <button onClick={handleSub} className="w-[200px] bg-[#ba8be1] rounded-[20px] h-[50px] cursor-pointer active:bg-amber-700 text-[30px]">-</button>
         </div>


         {/* <Hero/> */}
      

    </div>
)
}
export default Clicker



//    const[name, setName] = useState('initial value')
//     const [age, setAge] = useState(0)
// const updateName = ()=>{
//        setName("john")
     
// }

// const increaseAge = () =>{
//     setAge(age + 1)
// }
// return(
//     <>
//     <p>name:{name}</p>
//     <p>age:{age}</p>
//     <button onClick={increaseAge}>+</button>
//     <button onClick={updateName}>click</button>
//     </>
// )






































// import React from 'react'

// function Cwork() {
//     let count = 0
//     const handleClick = (name)=>{
//          if(count < 3){
//             count++
//             console.log(`${name} you clicked me ${count } times`)
//          }else {
//             console.log(`${name} stop clicking me`)
//          }
//     }

//     const handleChange = (e)=> {//e.target.textContent = "welcome"
//    e.target.textContent = "welcome"  
//     }
    

//   return (
//     <div>
//       <button onClick={(e)=>handleChange(e)}>click </button>
//     </div>
//   )
// }

// export default Cwork
