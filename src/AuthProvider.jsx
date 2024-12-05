
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";
import { auth } from "./firebase.init";

export const authContex=createContext()
export const useAuth = () => useContext(authContex);
const AuthProvider = ({routes}) => {
    const [user, steUser] = useState(null)
    const [loading, setLoding] = useState(true)
    const googleProvider= new GoogleAuthProvider
    const handelRegister =(email,password)=>{
        setLoding(true);
       return createUserWithEmailAndPassword(auth,email,password)
    }
    const handelLogin =(email,password)=>{
        setLoding(true);
       return signInWithEmailAndPassword(auth,email,password)
    }
    const handeLogout =()=>{
        setLoding(true);
        return signOut(auth);
    }
    const handelGoogleLogin =()=>{
        setLoding(true);
       return signInWithPopup(auth,googleProvider)
    }
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
          steUser(currentUser);
          setLoding(false);
        });
    
        return () => unsubscribe();
      }, []);

    const authinfo={
        user,
        steUser,
        loading,
        setLoding,
        handelRegister,
        handelLogin,
        handelGoogleLogin,
        handeLogout

    }
    return (
        <div>
            <authContex.Provider value={authinfo} >{routes}</authContex.Provider>
        </div>
    );
};

export default AuthProvider;