import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./Components/Layout/MainLayout";
import Home from "./Pages/Home/Home";
import Rules from "./Pages/Rule/Rules";
import ContactUs from "./Pages/Contacts/ContactUs";
import AboutUs from "./Pages/About/AboutUs";
import Login from "./Pages/Auth/Login";
import NotFound from "./Pages/NotFound";

const routers = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "rules", element: <Rules /> },
      { path: "contact", element: <ContactUs /> },
      { path: "about", element: <AboutUs /> },
    ],
  },
  { path: "/auth", element: <Login /> },
  { path: "/*", element: <NotFound /> },
]);

export { routers };
