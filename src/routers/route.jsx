import { createBrowserRouter } from "react-router"
import Root from "../root/Root"
import Home from "../pages/Home"
import Register from "../pages/Register"
import Login from "../pages/Login"
import AllRecipes from "../pages/AllRecipes"
import AddRecipe from "../pages/AddRecipe"
import PrivateRoute from "../contexts/PrivateRoute"
import RecipeDetails from "../pages/RecipeDetails"
import MyRecipe from "../pages/MyRecipe"
import ErrorPage from "../pages/ErrorPage"

const router = createBrowserRouter([
    {
        path: "/",
        Component:Root,
        errorElement:<ErrorPage></ErrorPage>,
        children:[
            {
                index:true,
                path:'/',
                loader:()=>fetch('https://recipe-book-server-umber.vercel.app/top-recipes'),
                Component:Home,
                 hydrateFallbackElement: <div className='flex justify-center h-[50vh]'><span className="loading loading-dots loading-xl"></span></div>
            },
            {
                path:'/register',
                Component:Register
            },
            {
                path:'/login',
                Component:Login
            },
            {
                path:'/all-recipes',
                loader:()=>fetch('https://recipe-book-server-umber.vercel.app/all-recipes'),
                Component:AllRecipes,
                hydrateFallbackElement: <div className='flex justify-center h-[50vh]'><span className="loading loading-dots loading-xl"></span></div>
            },
            {
                path:'/all-recipes/:id',
                loader:({params})=>fetch(`https://recipe-book-server-umber.vercel.app/all-recipes/${params.id}`),
                element:<PrivateRoute><RecipeDetails></RecipeDetails></PrivateRoute>
            },
            {
                path:'/add-recipe',
                element:<PrivateRoute><AddRecipe></AddRecipe></PrivateRoute>
            },
            {
                path:'/my-recipe',
                element:<PrivateRoute><MyRecipe></MyRecipe></PrivateRoute>
            },
            
        
        ]
      },
])

export default router