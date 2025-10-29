import { createBrowserRouter,createRoutesFromElements, Route } from "react-router-dom";
import AuthLayout from "../Authlayout/AuthLayout";
import Signin from "../pages/Signin";
import Signup from "../pages/Signup";

export const router = createBrowserRouter(
    (createRoutesFromElements(
        <Route>

            <Route element={<AuthLayout />}>
            <Route path="login" element={<Signin />} />
            <Route path="signup" element={<Signup />} />


            </Route>
            
        </Route>
    ))
)