import { Dialog } from '@headlessui/react'
import { Fragment, useState } from 'react'
import { toast } from 'react-toastify'
import { FaThumbsUp } from "react-icons/fa";
import { Fade } from "react-awesome-reveal";

const MyRecipeCard = ({ recipe, recipes, setRecipes }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [updateRecipe, setUpdateRecipe] = useState(null)
  const { _id, title, image, ingredient, instruction, preparationTime, likeCount } = recipe


  const handleDelete = (id) => {
    fetch(`https://recipe-book-server-umber.vercel.app/my-recipe/${id}`, {
      method: 'DELETE'
    })
      .then(res => res.json())
      .then(data => {
        if (data.deletedCount) {
          const remainRecipes = recipes.filter(recipe => recipe._id !== id)
          setRecipes(remainRecipes)
          toast.success(`Deleted Successfully`, {
              position: "top-right",
          });
        }
      })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const title = e.target.title.value
    const image = e.target.image.value
    const ingredient = e.target.ingredients.value
    const instruction = e.target.instructions.value
    const preparationTime = e.target.preparationTime.value
    const likeCount = Number(e.target.likeCount.value)
    // const likeCount = 0; 

    const breakfast = e.target.breakfast?.checked
    const lunch = e.target.lunch?.checked
    const dinner = e.target.dinner?.checked

    const selectedCategories = []
    if(breakfast){
      selectedCategories.push('Breakfast')
    }
    if (lunch) {
      selectedCategories.push('Lunch')
    }
    if (dinner) {
      selectedCategories.push('Dinner')
    }

    const selectedCuisine = e.target.selectedItem.value

    //console.log(title, image, ingredient, instruction, preparationTime, likeCount, selectedCategories, selectedCuisine)
    const recipeData = {
      title, image, ingredient, instruction, preparationTime, likeCount, selectedCategories, selectedCuisine
    }


    fetch(`https://recipe-book-server-umber.vercel.app/my-recipe/${_id}`, {
      method: 'PUT',
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify(recipeData)
    }

    )
      .then(res => res.json())
      .then(data => {
       // console.log(data)
        if (data.modifiedCount) {
          toast.success(`Updated Successfully`, {
              position: "top-right",
          });
        }
        const updatedRecipeInfo = recipes.map((updateItem) => {
          if (updateItem._id === _id) {
            return {
              ...updateItem,
              ...recipeData
            }
          }
          else {
            return updateItem
          }
        })
        setRecipes(updatedRecipeInfo);
        setIsOpen(false)
      })
  }

  return (
   <>
    <Fade className='cascade'>
      <div className="card bg-base-100 w-80 shadow-sm h-[500px]">
  <figure>
    <img
      src={image}
      alt="Shoes" className='w-full object-cover h-40' />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{title}</h2>
    <p>
        <span className='font-medium'>Ingredients: </span>
       {recipe.ingredient.length > 100 ? recipe.ingredient.slice(0, 40) + '...' : recipe.ingredient}
    </p>
    <p>
      <span className='font-medium'>Instruction: </span>
      {recipe.instruction.length > 100 ? recipe.instruction.slice(0, 70) + '...' : recipe.instruction}  
    </p>
   

          <p><span className='font-medium'>Category: </span>{" "}
            {
              Array.isArray(recipe.selectedCategories) ? recipe.selectedCategories.join(', ') : recipe.selectedCategories
            }
          </p>

    <div className='flex justify-between '>
       <p className='p-2 bg-gray-00 rounded-md text-center font-medium'> {recipe.selectedCuisine} </p> 
       <p className='p-2 bg-gray-00 rounded-md text-center font-medium'> {recipe.preparationTime} Hours </p> 
       <p className='p-1 bg-gray-00 rounded-full  flex items-center justify-center gap-1'> <span><FaThumbsUp/></span> <span className='font-medium' >{recipe.likeCount}</span></p> 
    </div>   
    <div className="flex justify-between items-center gap-10">
            <div className=' hover:scale-95 duration-300'><button onClick={() => {
              setUpdateRecipe(recipe)
              setIsOpen(true)
            }} className='btn bg-black text-white'>Update</button></div>
            <div className=' hover:scale-95 duration-300'><button onClick={() => handleDelete(_id)} className='btn bg-black text-white'>Delete</button></div>
          </div>
  </div>
      </div>

      
    </Fade>

    <Dialog as={Fragment} open={isOpen} onClose={() => setIsOpen(false)}>
        <div className="fixed inset-0 z-10 flex items-center justify-center bg-black ">
          <Dialog.Panel className="w-full max-w-4xl p-6  bg-white rounded-lg shadow-lg max-h-[80vh]">
            <Dialog.Title className="text-xl font-semibold mb-4 text-black">Update Recipe</Dialog.Title>
            <form onSubmit={handleSubmit} className="space-y-4">

              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                <div>
                  <label className='text-black'>Image URL</label>
                  <input name="image" defaultValue={updateRecipe?.image} className="input w-full" type="text" />
                </div>
                <div>
                  <label className='text-black'>Title</label>
                  <input name="title" defaultValue={updateRecipe?.title} className="input w-full" type="text" />
                </div>
              </div>

              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                <div>
                  <label className='text-black'>Ingredients</label>
                  <textarea name="ingredients" defaultValue={updateRecipe?.ingredient} className="textarea w-full"></textarea>
                </div>
                <div>
                  <label className='text-black'>Instructions</label>
                  <textarea name="instructions" defaultValue={updateRecipe?.instruction} className="textarea w-full"></textarea>
                </div>
              </div>

              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                <div>
                  <label className='text-black'>Cuisine</label>
                  <select name="selectedItem" defaultValue={updateRecipe?.selectedCuisine} className="select w-full">
                    <option value="Italian">Italian</option>
                    <option value="Mexican">Mexican</option>
                    <option value="Bangladeshi">Bangladeshi</option>
                  </select>
                </div>
                <div>
                  <label className='text-black'>Preparation Time</label>
                  <input name="preparationTime" defaultValue={updateRecipe?.preparationTime} type="number" className="input w-full" />
                </div>
              </div>

              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                <div>
                  <label className='text-black'>Categories</label>
                  <div className="flex gap-4">
                    <label className='text-black'><input type="checkbox" name="breakfast" defaultChecked={updateRecipe?.selectedCategories?.includes("Breakfast")} /> Breakfast</label>
                    <label className='text-black'><input type="checkbox" name="lunch" defaultChecked={updateRecipe?.selectedCategories?.includes("Lunch")} /> Lunch</label>
                    <label className='text-black'><input type="checkbox" name="dinner" defaultChecked={updateRecipe?.selectedCategories?.includes("Dinner")} /> Dinner</label>
                  </div>
                </div>
                <div>
                  <label className='text-black'>Like Count</label>
                  <input name="likeCount"
                    defaultValue={updateRecipe?.likeCount}
                    type="number" className="input w-full"
                  //  value={0}
                  // isReadOnly={true}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-4 pt-4">
                <button type="button" onClick={() => setIsOpen(false)} className="btn btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-primary">Update</button>
              </div>
            </form>
          </Dialog.Panel>
        </div>
    </Dialog>
   </>
  )
}

export default MyRecipeCard
