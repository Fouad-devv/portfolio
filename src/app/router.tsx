import { createBrowserRouter } from "react-router-dom"
import NotFoundPage from "@/features/NotFoundPage"
import ContactPage from "@/features/contact/ContactPage"
import HomePage from "@/features/home/HomePage"
import ParcoursPage from "@/features/parcours/ParcoursPage"
import ProjectDetailPage from "@/features/projects/ProjectDetailPage"
import ProjectsPage from "@/features/projects/ProjectsPage"
import RootLayout from "./RootLayout"

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/projets", element: <ProjectsPage /> },
      { path: "/projets/:slug", element: <ProjectDetailPage /> },
      { path: "/parcours", element: <ParcoursPage /> },
      { path: "/contact", element: <ContactPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
])
