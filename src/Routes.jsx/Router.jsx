import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Spinner from "../Components/Spinner";
import Home from "../Pages/Home";
import Profile from "../Pages/Profile";
import ProfileLayout from "../Layouts/ProfileLayout";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import AuthLayout from "../Layouts/AuthLayout";
import Details from "../Pages/Details";
import PrivateRoute from "./PrivateRoute";
import Error from "../Components/Error";
import EditProfile from "../Pages/EditProfile";
import Forgot from "../Pages/Forgot";


export const Router = createBrowserRouter([
    {
        path: '/',
        element: <HomeLayout />,
        hydrateFallbackElement: <Spinner />,
        errorElement: <Error />,
        children: [
            {
                path: '/',
                element: <Home />
            },



        ]
    },
    {
        path: '/profile',
        element: <ProfileLayout />,
        children: [
            {
                path: '/profile',
                element: <PrivateRoute>
                    <Profile />
                </PrivateRoute>
            },
            {
                path: '/profile/edit-profile',
                element: <EditProfile />
            },

        ]
    },
    {
        path: '/auth',
        element: <AuthLayout />,
        errorElement: <Error />,

        children: [
            {
                path: '/auth/login',
                element: <Login />,
            },
            {
                path: '/auth/register',
                element: <Register />
            }, {
                path: '/auth/forgot',
                element: <Forgot />
            }
        ]
    },
    {
        path: '/skill-details/:id',
        errorElement: <Error />,
        element: <PrivateRoute>
            <Details />
        </PrivateRoute>,
        hydrateFallbackElement: <Spinner />,
        loader: () => fetch('/skill.json'),
    }
])