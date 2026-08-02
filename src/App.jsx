import { Route, Routes } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import NotFound from './pages/NotFound.jsx'
import About from "./sections/About";

export default function App() {
  return (
    <>
      <Helmet>
        <title>Krishna Ranode | Portfolio</title>
        <meta
          name="description"
          content="Modern developer portfolio for Krishna Ranode — Computer Science student, Data Science enthusiast, and IoT developer."
        />
      </Helmet>

      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
