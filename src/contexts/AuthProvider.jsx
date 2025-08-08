import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword,onAuthStateChanged,signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth';
import { auth } from '../firebase/firebase.init';

const AuthProvider = ({children}) => {

      const [user,setUser] = useState(null)
      const [loading, setLoading] = useState(true)

    const createUser=(email,password)=>{
        setLoading(true)
        return createUserWithEmailAndPassword(auth,email,password)
    }

    const signInUser=(email,password)=>{
        setLoading(true)
        return signInWithEmailAndPassword(auth,email,password)
    }

     const updateUser =(updatedData)=>{
        setLoading(true)
        return updateProfile(auth.currentUser,updatedData)
       }

     const signOutUser=()=>{
        setLoading(true)
        return signOut(auth)
    }

     useEffect(()=>{
        const unSubscribe = onAuthStateChanged(auth, currentUser=>{
            // console.log("Current User Inside", currentUser)
            setUser(currentUser)
            setLoading(false)
        })

        return()=>{
            unSubscribe()
        }
    },[])

     useEffect(()=>{
     if(user){
        setLoading(false)
     }
    },[user])

    const userInfo={
        createUser,
        signInUser,
        user,
        setUser,
        signOutUser,
        updateUser,
        loading,
        setLoading
        
    }
    return (
        <AuthContext value={userInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;