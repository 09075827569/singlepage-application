import React from 'react'
import {useFormik} from 'formik'
import { Link } from 'react-router-dom'

const initialValues = {
  email:'',
  password:'',
  confirmPassword:'',
  firstName:'',
  secondName:''

}
const validate = values =>{
  const errors = {}

  if(!values.email){
    errors.email='Required'
  }else if(!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/i.test(values.email)){
    errors.email = 'Invalid email format'
  }

  if(!password.value){
    errors.password='Required'

  }
  else if(values.password.length < 8){
    errors.password='it needs to be 8 characters long'
  }
  

  if(!values.firstName){
    errors.firstName = 'Required'
  }
  if(!values.secondName){
    errors.secondName = 'Required'
  }
  if(!values.confirmPassword){
    errors.confirmPassword = 'Required'
  }
  else if(values.confirmPassword.length < 8 ){
    errors.confirmPassword = 'it needs to be 8 characters long'
  }else if(values.confirmPassword !== values.password){
    errors.confirmPassword = 'confim password does not match password'
  }
  return errors
}
function Signup() {

  const formik = useFormik({
    initialValues,
    validate,
    onSubmit: (values)=>{
console.log(values)
alert('form submitted')
    }

  })
  return (
    <div>
      <div className='flex justify-center mt-[100px]  '>
<div className='bg-[#6ef76e] p-[40px] rounded-[20px]'>
        <form action="" onSubmit={formik.handleSubmit}>
             <label htmlFor="firstName">FirstName</label><br />
          <input type="firstName"
          name='firstName'
          id='firstName'
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.firstName}
          placeholder='Input User Email'
           className='w-[300px] h-[50px] mt-[20px] mb-[10px] bg-[white] p-[20px] rounded-2xl' 
          />
          {formik.touched.firstName && formik.errors.firstName ? (
            <div  className='text-[red]'>{formik.errors.firstName}</div>
          ):null}
          <br />

               <label htmlFor="secondName">secondName</label><br />
          <input type="secondName"
          name='secondName'
          id='secondName'
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.secondName}
          placeholder='Input User Email'
           className='w-[300px] h-[50px] mt-[20px] mb-[10px] bg-[white] p-[20px] rounded-2xl' 
          />
          {formik.touched.secondName && formik.errors.secondName ? (
            <div  className='text-[red]'>{formik.errors.secondName}</div>
          ):null}
          <br />
          <label htmlFor="email">Email</label><br />
          <input type="email"
          name='email'
          id='email'
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.email}
          placeholder='Input User Email'
           className='w-[300px] h-[50px] mt-[20px] mb-[10px] bg-[white] p-[20px] rounded-2xl' 
          />
          {formik.touched.email && formik.errors.email ? (
            <div  className='text-[red]'>{formik.errors.email}</div>
          ):null}
          <br />
          <label htmlFor="password">Password</label><br />
          <input type="password"
          name='password'
          id='password'
          placeholder='Input Password'
          className='w-[300px] h-[50px] mt-[20px] mb-[30px] bg-[white] p-[20px] rounded-2xl'
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.password}
          /> 
          {formik.touched.password && formik.errors.password ? (
            <div className='text-[red]'>{formik.errors.password}</div>
          ) : null}
          <br />
          
               <label htmlFor="confirmPassword">confirmPassword</label><br />
          <input type="confirmPassword"
          name='confirmPassword'
          id='confirmPassword'
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.confirmPassword}
          placeholder='Input User Email'
           className='w-[300px] h-[50px] mt-[20px] mb-[10px] bg-[white] p-[20px] rounded-2xl' 
          />
          {formik.touched.confirmPassword && formik.errors.confirmPassword ? (
            <div  className='text-[red]'>{formik.errors.confirmPassword}</div>
          ):null}
          <br />
          
        <div className='gap-[50px]'>  
          <Link to='/login' className='mr-[200px] cursor-pointer'>Login</Link>  
         <button type='submit' className='cursor-pointer'>Sign up</button>
         
         </div>
                  </form>
                  </div>
      </div>
    </div>
  )
}

export default Signup
