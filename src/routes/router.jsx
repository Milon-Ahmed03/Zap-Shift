import { createBrowserRouter } from "react-router";
import RootLayouts from "../Layouts/RootLayouts";
import Home from "../pages/Home/Home/Home";
import Coverage from "../pages/coverage/Coverage";
import AboutUs from "../pages/AboutUs/AboutUs";
import AuthLayout from "../Layouts/AuthLayout";
import Login from "../pages/Auth/login/Login";
import Register from "../pages/Auth/login/Register/Register";
import PriveteRoute from "./PriveteRoute";
import Rider from "../pages/rider/Rider";
import SendParcel from "../pages/sendParcel/SendParcel";
import ErrorPage from "../pages/ErrorPage";
import DashboardLayout from "../Layouts/DashboardLayout";
import MyParcels from "../pages/dashboard/MyParcels";
import Layout from "../Layouts/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout><RootLayouts></RootLayouts></Layout>,
    children:[
      {
        index: true,
        Component: Home
      },
      {
        path: '/Rider',
        element: <PriveteRoute><Rider></Rider></PriveteRoute>
      },
      {
        path: '/Send-Parcel',
        element: <PriveteRoute><SendParcel></SendParcel></PriveteRoute>,
        loader: () => fetch('/ServceCenter.json').then(res => res.json())
      },
      {
        path: '/Coverage',
        Component: Coverage,
        loader: () => fetch('/ServceCenter.json').then(res => res.json())
      },
      {
        path:'/AboutUs',
        Component: AboutUs
      },
      {
        path:'/*',
        Component: ErrorPage
      }
    ]
  },
  {
    path: '/',
    element: <Layout><AuthLayout></AuthLayout></Layout>,
    children: [
      {
        path: 'Login',
        Component: Login
      },
      {
        path: 'Register',
        Component: Register
      }
    ]
  },
  {
    path: '/dashboard',
    element: <PriveteRoute><DashboardLayout></DashboardLayout></PriveteRoute>,
    children: [
      {
        path: 'my-parcels',
        element: <Layout><MyParcels></MyParcels></Layout>
      }
    ]
  }
  // Component: MyParcels
]);