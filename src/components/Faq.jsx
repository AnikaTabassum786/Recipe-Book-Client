import React from 'react';
import faq from '../assets/faq.jpg'

const Faq = () => {
  return (
    <div className=' w-11/12 mx-auto '>
      
      <div className="flex flex-col-reverse lg:flex-row justify-center items-center lg:items-stretch  gap-10">

      <div className='w-1/2'>
      <div className="collapse collapse-plus bg-base-100 border border-base-300 ">
        <input type="radio" name="my-accordion-3" defaultChecked />
        <div className="collapse-title font-semibold">How can I submit my own recipe?</div>
        <div className="collapse-content text-sm">After login, you can add your recipe in My Recipe page. 

  </div>
      </div>
      <div className="collapse collapse-plus bg-base-100 border border-base-300">
        <input type="radio" name="my-accordion-3" />
        <div className="collapse-title font-semibold">Are the recipes beginner-friendly?</div>
        <div className="collapse-content text-sm">Yes, most recipes include simple steps and ingredients.</div>
      </div>
      <div className="collapse collapse-plus bg-base-100 border border-base-300">
        <input type="radio" name="my-accordion-3" />
        <div className="collapse-title font-semibold">Do I need an account to view recipes details?</div>
        <div className="collapse-content text-sm">Yes, after login you can view details.</div>
      </div>



      <div className="collapse collapse-plus bg-base-100 border border-base-300">
        <input type="radio" name="my-accordion-3" />
        <div className="collapse-title font-semibold">Are there recipe variations?</div>
        <div className="collapse-content text-sm">Yes, including Italian, Bangladeshi, and Mexican cuisines.</div>
      </div>

      

      <div className="collapse collapse-plus bg-base-100 border border-base-300">
        <input type="radio" name="my-accordion-3" />
        <div className="collapse-title font-semibold">Can I update my recipe?</div>
        <div className="collapse-content text-sm">Yes, you can add, update and also delete your recipe.</div>
      </div>

      
      </div>


      <div className='w-1/2'>
        <img className='h-full w-full object-cover ' src={faq} alt="" />
      </div>

      </div>



      
    </div>
  );
};

export default Faq;