/* eslint-disable react-refresh/only-export-components */
import { lazy, Suspense } from "react"
import { createBrowserRouter } from "react-router-dom"
import RootLayout from "./RootLayout"

const HomePage = lazy(() => import("@/features/home/HomePage"))
const ProjectsPage = lazy(() => import("@/features/projects/ProjectsPage"))
const ProjectDetailPage = lazy(() => import("@/features/projects/ProjectDetailPage"))
const ParcoursPage = lazy(() => import("@/features/parcours/ParcoursPage"))
const ContactPage = lazy(() => import("@/features/contact/ContactPage"))
const NotFoundPage = lazy(() => import("@/features/NotFoundPage"))

function PageFallback() {
  return <div className="min-h-screen" />
}

function wrap(element: React.ReactElement) {
  return <Suspense fallback={<PageFallback />}>{element}</Suspense>
}

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: "/", element: wrap(<HomePage />) },
      { path: "/projets", element: wrap(<ProjectsPage />) },
      { path: "/projets/:slug", element: wrap(<ProjectDetailPage />) },
      { path: "/parcours", element: wrap(<ParcoursPage />) },
      { path: "/contact", element: wrap(<ContactPage />) },
      { path: "*", element: wrap(<NotFoundPage />) },
    ],
  },
])
