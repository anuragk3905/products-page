import { createBrowserRouter, RouterProvider } from "react-router"
import RootLayout from "./components/RootLayout"
import ProductsList from "./components/ProductsList"
import Product from "./components/Product"

function App() {

  const routerObj = createBrowserRouter([
    {
      path:'/',
      element:<RootLayout/>,
      children:[
        {
          path:"",
          element:<ProductsList/>
        },
        {
          path:"products",
          element:<ProductsList/>
        },
        {
          path:"product",
          element:<Product/>
        }
      ]
    }
  ])

  return <RouterProvider router={routerObj}/>
}

export default App