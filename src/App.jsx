
import { createHashRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Home from './Components/Home/Home'
import MealDetails from './Components/MealsDetails/MealsDetails'

function App() {

  const Routes = createHashRouter([
    {
      path:'/', element: <Home/>
    },

    {
      path:'/meal/:id', element: <MealDetails/>
    },

    {
      path:'*', element: <div className='text-center mt-20 text-8xl text-red-700'> 404 - Page Not Found </div>
    }
  ])
  return (
    <RouterProvider router={Routes}/>
  )
}

export default App
