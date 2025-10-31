import { Route, Routes } from "react-router";
import SingIn from "./SignIn";
import SingUp from "./SignUp";

export default function App()
{
  return(
   <>
   <Routes>
   <Route path="/" element={<SingUp />} />
    <Route path="/login" element={<SingIn />} />
    <Route path="/signup" element={<SingUp />} />
   </Routes>
  
   </>
  )
}