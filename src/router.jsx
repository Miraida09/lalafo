import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Service from "./pages/Service";
import Profile from "./pages/Profile";
import List from "./pages/List"
import Homework from "./pages/Homework"

const myRouter = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                path: "",
                element: <Home />
            },
            {
                path: "about",
                element: <About />
            },

            {
                path: "contact",
                element: <Contact />
            },
            {
                path: "service",
                element: <Service />
            },
            {
                path: "profile",
                element: < Profile />
            },
            {
                path: "list",
                element: <List />
            },
            {
                path: "homework",
                element: < Homework />
            },
        ]
    }
])

export default myRouter