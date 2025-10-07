import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router'
import Home from "./pages/Home.jsx";
import Blogs from "./pages/Blogs.jsx"
import About from "./pages/About.jsx"
import Contact from "./pages/Contact.jsx"
import AddNewBlog from './pages/AddNewBlog.jsx'
import ManageBlog from './pages/ManageBlog.jsx'
import BlogDetails from './pages/BlogDetails.jsx'
import UpdateBlog from './pages/UpdateBlog.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<App />}>
          <Route index element={<Home />} />
          <Route path='/blogs' element={<Blogs />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/add-blog' element={<AddNewBlog />} />
          <Route path='/manage-blog' element={<ManageBlog />} />
          <Route path='/blogs/:id' element={<BlogDetails />} />
          <Route path='/blogs/edit/:id' element={<UpdateBlog />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
