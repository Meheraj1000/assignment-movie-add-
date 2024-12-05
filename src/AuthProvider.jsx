import { createContext } from "react";

export const authContex=createContext()


const AuthProvider = ({routes}) => {
    return (
        <div>
            <authContex.Provider>{routes}</authContex.Provider>
        </div>
    );
};

export default AuthProvider;