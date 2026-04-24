import { createBrowserRouter } from "react-router";
import AdminLayout from "../layout/admin";
import Layout from "../layout/client";
import Home from "../pages/client/home";
import Blogs from "../pages/client/blogs";
import SingleBlog from "../pages/client/singleBlog";
import Tours from "../pages/client/tours";
import SingleTour from "../pages/client/singleTour";
import DashBoard from "../pages/admin/dashboard";
import AdminTours from "../pages/admin/tours";
import CreateTour from "../pages/admin/createTour";
import EditTour from "../pages/admin/editTour";
import AdminBlogs from "../pages/admin/blogs";
import CreateBlog from "../pages/admin/createBlog";
import EditBlog from "../pages/admin/editBlog";
import Login from "../pages/auth/login";
import ProtectedRoute from "../protected";

export const routers = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        element: <Blogs />,
        path: "blogs",
      },
      {
        element: <SingleBlog />,
        path: "blogs/:id",
      },
      {
        element: <Tours />,
        path: "tours",
      },
      {
        element: <SingleTour />,
        path: "tours/:id",
      },
    ],
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoute>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <DashBoard />,
      },
      {
        path: "tours",
        element: <AdminTours />,
      },
      {
        path: "tours/create",
        element: <CreateTour />,
      },
      {
        path: "tours/edit/:id",
        element: <EditTour />,
      },
      {
        path: "blogs",
        element: <AdminBlogs />,
      },
      {
        path: "blogs/create",
        element: <CreateBlog />,
      },
      {
        path: "blogs/edit/:id",
        element: <EditBlog />,
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
]);
