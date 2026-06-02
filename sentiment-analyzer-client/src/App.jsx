import {createBrowserRouter, RouterProvider} from "react-router-dom"
import {Toaster} from "react-hot-toast";
import ErrorPage from "./pages/ErrorPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import About from "./pages/About.jsx";
import Footer from "./pages/Footer.jsx";
import FeedbackHistory from "./pages/FeedbackHistory.jsx";
import DashboardContent from "./pages/DashboardContent.jsx";

function App() {
    const router = createBrowserRouter([
        {
            path: "/",
            element:  <LoginPage />,

        },
        {
            path: "/login",
            element:  <ErrorPage />,
        },

        {
            path: "/success",
            element:  <Dashboard />,
            children: [
                { index: true, element: <DashboardContent /> },
                { path: "history", element: <FeedbackHistory /> },
            ],
        },
    ]);


    return (
        <>
            <Toaster position="top-center"
                     reverseOrder={false}
                     containerStyle={{
                        top: 30,
                        right: 10,
                        zIndex: 9999,
                    }}
                     toastOptions={{
                         style: {
                             background: '#9333ea',
                             color: '#ffffff',
                         },
                         duration: 3000,
                     }}
            />

            <RouterProvider router={router} />
        </>
    );

}

export default App
