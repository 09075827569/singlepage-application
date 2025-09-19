import React from 'react'
import {useFormik} from 'formik'
import { Link } from 'react-router-dom'

const initialValues = {
  email:'',
  password:''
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
  return errors
}
function Login() {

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
        <div className='gap-[50px]'>  
          <button type='submit' className='mr-[200px] cursor-pointer'>Login</button>  
         <Link to='/signup' className='cursor-pointer'>Sign up</Link>
         
         </div>
                  </form>
                  </div>
      </div>
    </div>
  )
}

export default Login
