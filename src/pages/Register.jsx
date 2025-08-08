import React, { use } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../contexts/AuthContext';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '../firebase/firebase.init';
import { toast } from 'react-toastify';

const Register = () => {

    const { createUser, updateUser, setUser } = use(AuthContext)
    const provider = new GoogleAuthProvider()
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault();

        const name = e.target.name.value;
        const email = e.target.email.value;
        const photo = e.target.photo.value
        const password = e.target.password.value
        console.log(name, email, photo, password)

        const isUpperCase = /[A-Z]/;
        const isLowerCase = /[a-z]/

        if (password.length < 6) {
            // alert('Password must be 6 character')
            toast.warn("Password Must Be 6 Character", {
                position: "top-right",
            });
            return
        }

        else if (isUpperCase.test(password) === false) {
            toast.warn("Password Must Have Capital Letter", {
                position: "top-right",
            });
            return
        }

        else if (isLowerCase.test(password) === false) {
            toast.warn("Password Must Have Small Letter", {
                position: "top-right",
            });
            return
        }

        createUser(email, password)
            .then(userCredential => {
                // console.log(result)
                const user = userCredential.user;
                console.log(user);

                updateUser({ displayName: name, photoURL: photo })
                    .then(() => {
                        setUser({ ...user, })
                        toast.success(`Registration  Successfully `, {
                            position: "top-right",
                        });
                        navigate('/')
                    })
                    .catch((error) => {
                        setUser(user)
                        // console.log(error)
                        toast.error(error, {
                            position: "top-right",
                        });
                    })
            })
            .catch(error => {
                // console.log(error)
                toast.error(error.message, {
                    position: "top-right",
                });
            })
    }

    const handleRegister = () => {
        //   console.log('Clicked')

        signInWithPopup(auth, provider)
            .then(result => {
                // console.log(result.user)
                setUser(result.user)
                toast.success(`Registration  Successfully `, {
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
        <div>
            <div className="hero-content flex-col  lg:flex-row-reverse h-[90vh]">
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <p className='text-xl text-start pt-2 px-6 font-semibold'>Registration</p>
                    <div className="card-body">
                        <form onSubmit={handleSubmit}>

                            <label className="label">Name</label>
                            <input type="text" name='name' className="input mt-1" placeholder="Name" required />

                            <label className="label mt-2">Photo URL</label>
                            <input name='photo' type="text" className="input mt-1" placeholder="Photo URL" required />

                            <label className="label  mt-2">Email</label>
                            <input type="email" name='email' className="input mt-1" placeholder="Email" required />

                            <label className="label mt-4 ">Password</label>

                            <input type="text" name='password' className="input mt-1" placeholder="Password" required />


                            <div ><button className="btn btn-neutral mt-4 w-full">Register</button></div>

                        </form>

                        <button onClick={handleRegister} className="btn bg-black text-white border-[#e5e5e5]">
                            <svg className='rounded-full ' aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                            Login with Google
                        </button>

                        <div>
                            <p>Already registered?   Please <Link to={'/login'} className='font-semibold text-blue-500 hover:underline'>Login</Link> </p>
                        </div>


                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;