import { useState } from 'preact/hooks'
import preactLogo from './assets/preact.svg'
import viteLogo from '/vite.svg'
import './app.css'
import About from './components/About/About'
import Skills from './components/Skills/Skills'
import Experience from './components/Experience/Experience'
import Work from './components/Work/Work'
import Home from './components/Home/Home'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MasterLayout from './components/MasterLayout/MasterLayout'
import NotFound from './components/NotFound/NotFound'

export function App() {
  const [count, setCount] = useState(0)
  let routes=createBrowserRouter([
    {
      path:'/',element:<MasterLayout/>,
     
      children:[
      { index: true, element: <Home /> },  
      {path:'home',element:<Home/>},
{ path:'skills',element:<Skills/>},
{ path:'about',element:<About/>},
  {path:'work',element:<Work/>},
  {path:'experience',element:<Experience/>},
   
      ]
    }
  ])

  return (
    <>
  <RouterProvider router={routes}></RouterProvider>
    </>
  )
}
