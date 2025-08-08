import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import { FaThumbsUp } from "react-icons/fa";
import { Fade } from "react-awesome-reveal";

const RecipeDetails = () => {
    const recipe = useLoaderData()
   // console.log(recipe)

   
    const [count,setCount] = useState(parseInt(recipe.likeCount))

    const handleIncrease=()=>{
        //console.log('clicked')
        const updateCount = count+1;
        setCount(updateCount)

        fetch(`https://recipe-book-server-umber.vercel.app/all-recipes/${recipe._id}/like`,{
            method: 'PATCH',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify({likeCount:updateCount})
        }
        )
        .then(res=>res.json())
        .then(data=>{
            console.log(data)
        })
    }
   

    return (
        <Fade className='cascade'>
        <p className='text-center mt-6 text-md md:text-xl lg:text-2xl'> <span className='font-semibold ext-md md:text-xl lg:text-2xl'>{count}</span>  People Interested In This Recipe</p>
        <div className='flex flex-col gap-1 mb-10 p-8 md:p-6 lg:p-4'>
            <p className='text-2xl font-semibold'>{recipe.title}</p>
            <img className='w-[500px] h-[300px] mt-4 mb-4' src={recipe.image} alt="Image" />
            <div className='flex items-center gap-1'>
            <button className='cursor-pointer' onClick={handleIncrease}><FaThumbsUp /></button>
            <p>{count}</p>
            </div>
            <p><span className='font-medium '>Ingredients: </span> {recipe.ingredient}</p>
            <p><span className='font-medium'>Instruction: </span>{recipe.instruction}</p>
            <p><span className='font-medium'>Category: </span>{
              Array.isArray(recipe.selectedCategories) ? recipe.selectedCategories.join(', ') : recipe.selectedCategories
            }</p>
            <p><span className='font-medium'>Cuisine: </span>{recipe.selectedCuisine}</p>
            <p><span className='font-medium'>Preparation Time: </span><span className='font-medium'>{recipe.preparationTime}</span> Hours</p>
            
        </div>
        </Fade>
    );
};

export default RecipeDetails;



