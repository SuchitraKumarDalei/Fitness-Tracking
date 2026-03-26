import { Button } from "@mui/material";

export default function Header(){
    return (
        <header className="border-b h-[10vh] flex justify-between items-center px-10">
            <h1 className="text-xl ml-4">Header</h1>
            <div>
               <Button variant="outlined" >Logout</Button>
            </div>
        </header>
    )
}