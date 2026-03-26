import { Button } from "@mui/material";
import { useContext } from "react";
import { AuthContext } from "react-oauth2-code-pkce";

export default function LoginPage(){
    const { token, tokenData, logIn, logOut, isAuthenticated } = useContext(AuthContext);
    return (
        <>
            <div className="w-full h-[80vh] flex justify-center items-center border-b">
                <button className="border-1 border-gray-400 hover:bg-gray-100 hover:cursor-pointer rounded-md bg-gray h-10 w-[100px]" onClick={()=>logIn()} >Login</button>
            </div>
        </>
    )
}