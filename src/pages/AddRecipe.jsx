import React, { use } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { toast } from 'react-toastify';
import { Fade } from "react-awesome-reveal";

const AddRecipe = () => {
    const { user } = use(AuthContext)

    const handleSubmit = (e) => {
        e.preventDefault()

        const userName = user.displayName
        const userEmail = user.email
        const title = e.target.title.value
        const image = e.target.image.value
        const ingredient = e.target.ingredients.value
        const instruction = e.target.instructions.value
        const preparationTime = e.target.preparationTime.value
        // const likeCount = e.target.likeCount.value
        const likeCount = 0;
        const breakfast = e.target.breakfast?.checked
        const lunch = e.target.lunch?.checked
        const dinner = e.target.dinner?.checked



        const selectedCategories = [];
        if (breakfast) {
            selectedCategories.push('Breakfast')
        }
        if (lunch) {
            selectedCategories.push('Lunch')
        }
        if (dinner) {
            selectedCategories.push('Dinner')
        }

        const selectedCuisine = e.target.selectedItem.value

        const recipeData = {
            userName, userEmail, title, image, ingredient, instruction, preparationTime, likeCount, selectedCategories, selectedCuisine
        }

        console.log(recipeData)

        fetch('https://recipe-book-server-umber.vercel.app/add-recipe', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(recipeData)
        })
            .then(res => res.json())
            .then(data => {
                // console.log(data)
                if (data.insertedId) {
                    toast.success(`Recipe Added Successfully `, {
                        position: "top-right",
                    });
                    e.target.reset()
                }
            })
    }

    return (
        <Fade className='my-8 '>
           
 <div className='text-center my-6 text-md md:text-xl lg:text-2xl '>Form To Add Your Recipe</div>
            <form onSubmit={handleSubmit} className='shadow-2xl rounded-lg py-4 '>
                <div className='max-w-4xl mx-auto p-6 md:p-4 lg:p-2 '>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        <div className='col-span-1'>
                            <label className='block mb-2 text-sm font-medium text-gray'>Image URL</label>
                            <input name="image" className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition' type="text" placeholder='Enter image URL' />
                        </div>

                        <div className='col-span-1'>
                            <label className='block mb-2 text-sm font-medium text-gray'>Title</label>
                            <input name='title' className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition' type="text" placeholder='Title' />
                        </div>
                    </div>
                </div>

                <div className='max-w-4xl mx-auto p-6 md:p-4 lg:p-2'>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        <div className='col-span-1'>
                            <label className='block mb-2 text-sm font-medium text-gray'>Ingredients</label>
                            <textarea name='ingredients' className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition' type="textarea" placeholder='Ingredients' />
                        </div>

                        <div className='col-span-1'>
                            <label className='block mb-2 text-sm font-medium text-gray'>Instructions </label>
                            <textarea name='instructions' className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition' type="textarea" placeholder='Instructions' />
                        </div>
                    </div>
                </div>

                <div className='max-w-4xl mx-auto p-6 md:p-4 lg:p-2'>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        <div className='col-span-1'>
                            <label>
                                Cuisine :
                                <select name="selectedItem" className='cursor-pointer'>
                                    <option value="Italian" className='text-black cursor-pointer'>Italian</option>
                                    <option value="Mexican" className='text-black cursor-pointer'>Mexican</option>
                                    <option value="Bangladeshi" className='text-black cursor-pointer'>Bangladeshi</option>
                                    <option value="Chinese" className='text-black cursor-pointer'>Chinese</option>
                                </select>
                            </label>

                        </div>

                        <div className='col-span-1'>
                            <label className='block mb-2 text-sm font-medium text-gray'>Preparation Time </label>
                            <input name='preparationTime' className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition' type="number" placeholder='Preparation Time' />
                        </div>
                    </div>
                </div>

                <div className='max-w-4xl mx-auto p-6 md:p-4 lg:p-2'>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        <div className='col-span-1'>
                            <label className='block mb-2 text-sm font-medium '>Categories</label>
                            <div className='grid grid-cols-4 gap-2'>
                                <div className='flex gap-4'>
                                    <div className='flex gap-2'>
                                        <input type="checkbox" name="breakfast" value="Breakfast" />
                                        <p>Breakfast</p>
                                    </div>

                                    <div className='flex gap-2'>
                                        <input type="checkbox" name="lunch" value="Lunch" />
                                        <p>Lunch</p>
                                    </div>


                                    <div className='flex gap-2'>
                                        <input type="checkbox" name="dinner" value="Dinner" />
                                        <p>Dinner</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className='col-span-1'>
                            <label className='block mb-2 text-sm font-medium text-gray'>Like count</label>
                            <input name='likeCount'
                                className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition' type="number"
                                value={0}
                                readOnly
                                placeholder='Like count' />
                        </div>
                    </div>
                </div>

                <div className='flex justify-center items-center hover:scale-95 duration-300 mt-4'>
                    <button className='btn w-1/4  bg-black text-white'>Add Recipe</button>
                </div>
            </form>
        </Fade>
    );
};

export default AddRecipe;



