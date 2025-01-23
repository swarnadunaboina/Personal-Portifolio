import { StrictMode } from 'react'
import './index.css'
import ReactDom from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import About from './Components/About';
import Portifolio from './Components/Portifolio';
import Resume from './Components/Resume';
import Contact from './Components/Contact';
import Services from './Components/Services';
import App from './App';
 const router = createBrowserRouter([
  {
    path:'/',
    element:< App />
  },
  {
    path:'about',
    element:< About />
  },
  {
    path:'portifolio',
    element:< Portifolio />
  },
  {
    path:'resume',
    element:< Resume />
  },
  {
    path:'contact',
    element:< Contact />
  },
  {
    path:'services',
    element:< Services />
  },
 
 ])
ReactDom.createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} future={{
    v7_startTransition: true,
  }}/>
  </StrictMode>,
)
