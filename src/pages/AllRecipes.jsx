import React from 'react';
import { useLoaderData } from 'react-router';
import CardRecipe from './CardRecipe';
import { Fade } from "react-awesome-reveal";

const AllRecipes = () => {
    const allRecipes = useLoaderData()
    console.log(allRecipes)
    return (
        
        <Fade className='my-8 cascade'>
           <div className='text-center text-xl mb-4'> Total Recipes <span className='font-bold'> {allRecipes.length}</span></div>
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-2 place-items-center'>
            {
                allRecipes?.map((recipe,index)=>{
                    return(
                        <CardRecipe key={index} recipe={recipe}>
                         
                        </CardRecipe>
                    )
                })
            }
        </div>
        </Fade>
        
    );
};

export default AllRecipes;