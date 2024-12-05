
import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup, signOut } from "firebase/auth";
import { createContext, useContext, useState } from "react";



export const authContex=createContext()
export const useAuth = () => useContext(authContex);
const AuthProvider = ({routes}) => {
    const [user, steUser] = useState(null)
    const [loading, setLoding] = useState(true)
    const googleProvider= new GoogleAuthProvider
    const handelRegister=(email,password)=>{
        setLoding(true);
       return createUserWithEmailAndPassword(auth,email,password)
    }
    const handelLogin=(email,password)=>{
       return signInWithEmailAndPassword(auth,email,password)
    }
    const handeLogout=()=>{
        setLoding(true);
        return signOut
    }
    const handelGoogleLogin=()=>{
        setLoding(true);
        signInWithPopup(auth,googleProvider)
    }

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