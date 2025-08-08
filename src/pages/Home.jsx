import React from 'react';
import { Link, useLoaderData, useNavigate } from 'react-router';
import { FaThumbsUp } from "react-icons/fa";
import Slider from '../components/Slider';
import Faq from '../components/Faq';
import Count from '../components/Count';
import { Cursor, useTypewriter } from 'react-simple-typewriter';
import { Fade } from "react-awesome-reveal";

const Home = () => {
    const recipes = useLoaderData()
    //console.log(recipes)

    const navigate = useNavigate(0)

    const handleShowAllRecipe = () => {
        navigate('/all-recipes')
    }

    const [text] = useTypewriter({
        words: ['to our KolaPata', 'to a world of delicious possibilities'],
        loop: 0
    })

    return (
        <Fade className='my-8  flex flex-col gap-10 cascade'>
            <div className='text-center text-xl'>
                <span>Welcome <span>{text}</span><Cursor></Cursor></span>
            </div>
            <Slider></Slider>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-8 md:p-6 lg:p-2 mx-auto '>
                {
                    recipes.map((recipe, index) => {
                        return (
                            <>
                               
                                <div className="card bg-base-100 w-80 shadow-sm" key={index}>
                                    <figure>
                                        <img
                                            className='w-full h-60 object-cover'
                                            src={recipe.image}
                                            alt={recipe.image ? "Image" : "Placeholder"} />
                                    </figure>
                                    <div className="card-body">
                                        <div className='flex justify-between'>
                                            <h2 className="card-title text-md md:text-lg lg:text-xl">{recipe.title}</h2>
                                            <div className='flex items-center gap-1 text-sm md:text-base lg:text-md'>
                                                <FaThumbsUp className='text-black' />
                                                <button className='text-black'>{recipe.likeCount}</button>
                                            </div>
                                        </div>
                                        <p className='flex justify-center items-center text-base lg:text-lg'>{recipe.selectedCuisine}</p>
                                       <div className='flex justify-center items-center hover:scale-95 duration-300'><Link to={`/all-recipes/${recipe._id}`}><button className='btn bg-black text-white'>View Details</button></Link></div>
                                    </div>
                                </div>
                            </>
                        )
                    })
                }
            </div>

            <div className='flex justify-center items-center hover:scale-95 duration-300'>
                <button className="btn border border-white bg-black text-white  w-1/3"
                onClick={handleShowAllRecipe}
                >See All Recipes</button>
            </div>

            <Faq></Faq>
            <Count></Count>
        </Fade>
    );
};

export default Home;