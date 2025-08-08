import React, { use } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../contexts/AuthContext';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '../firebase/firebase.init';
import { toast } from 'react-toastify';

const Login = () => {

  const { signInUser, setUser } = use(AuthContext)
  const provider = new GoogleAuthProvider()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault();


    const email = e.target.email.value
    const password = e.target.password.value
    console.log(email, password)

    signInUser(email, password)
      .then(result => {

        // console.log(user)
        toast.success(`Login  Successfully `, {
          position: "top-right",
        });
        navigate('/')
      })
      .catch(error => {
        // console.log(error.code,error.message)
        toast.error(error.message, {
          position: "top-right",
        });
      })

  }

  const handleLogin = () => {
    //console.log('Clicked')

    signInWithPopup(auth, provider)
      .then(result => {
        //console.log(result.user)
        setUser(result.user)
        toast.success(`Login  Successfully `, {
          position: "top-right",
        });
        navigate('/')

      })
      .catch(error => {
        //console.log(error.message)
        toast.error(error.message, {
          position: "top-right",
        });
      })
  }

  return (
    <div className="hero h-[80vh] ">
      <div className=" card bg-base-100 w-full max-w-sm  shadow-2xl">
        <p className='text-xl text-start pt-2 px-6 font-semibold'>Login</p>
        <div className="flex justify-center  card-body">
          <form onSubmit={handleSubmit}>
            <label className="label ">Email</label>
            <input type="email" name='email' className="input mt-1" placeholder="Email" required />
            <label className="label mt-2">Password</label>
            <input type="password" name='password' className="input mt-1" placeholder="Password" required />
            <div className='mt-2'><a className="link link-hover ">Forgot password?</a></div>
            <button className="btn btn-neutral mt-4 w-full">Login</button>
          </form>

          <button onClick={handleLogin} className="btn bg-black text-white border-[#e5e5e5]">
            <svg className='rounded-full ' aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
            Login with Google
          </button>

          <div>
            <p>Don't Account? Please <Link to={'/register'} className='font-semibold text-blue-500 hover:underline'>Register</Link> </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;