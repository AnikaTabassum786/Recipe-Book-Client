import React from 'react';
import { Link } from 'react-router';
import { FaThumbsUp } from "react-icons/fa";

const CardRecipe = ({ recipe }) => {
    const { _id, title, image, selectedCuisine, likeCount } = recipe
    return (
        <div>
           
                

          <div className="card bg-base-100 w-60 shadow-sm">
                                              <figure>
                                                  <img
                                                      className='w-full h-40 object-cover'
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
           
        </div>
    );
};

export default CardRecipe;