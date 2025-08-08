import React, { use, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import MyRecipeCard from './MyRecipeCard';



const MyRecipe = () => {
    const { user } = use(AuthContext)
    const [recipes, setRecipes] = useState()

    useEffect(() => {
        fetch(`https://recipe-book-server-umber.vercel.app/my-recipe/${user.email}`)
            .then(res => res.json())
            .then(data => {
                setRecipes(data)
            })
    }, [user.email])


    return (
        <div className='my-8 cascade'>
            {
                recipes && recipes.length>0 ?
                 <div className='text-center my-6 text-md md:text-xl lg:text-2xl'>All recipes that you have added here</div>
                 :
                 <div  className='text-center my-6 text-md md:text-xl lg:text-2xl'>Yor are not added any recipe. </div>
            }
           

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 p-0 lg:p-6 place-items-center gap-8">
                {
                recipes?.map((recipe, index) => {
                    return (
                       
                        <MyRecipeCard key={index} recipe={recipe} recipes={recipes} setRecipes={setRecipes}>
                        </MyRecipeCard>
                    )
                })
            }
            </div>
               
        </div>
    );
};

export default MyRecipe;