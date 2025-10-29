import { createBrowserRouter,createRoutesFromElements, Route } from "react-router-dom";
import App from "../App";

export const router = createBrowserRouter(
    (createRoutesFromElements(
        <Route element={<App />}>

            <Route element={<AuthLayout />}>
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<Signup />} />


            </Route>
            
        </Route>
    ))
)