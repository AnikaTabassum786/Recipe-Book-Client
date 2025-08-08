import React from 'react';
import CountUp from 'react-countup';


const Count = () => {
    return (
        <div className='w-11/12 mx-auto '>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 place-items-center gap-6'>
            <div className='flex flex-col gap-1  bg-gray-200 rounded-md p-4 w-[250px] '>
            
            <CountUp className='font-bold text-black mt-2'
                    start={300}
                    end={500} 
                    suffix="+"
                    duration={7}
                />
                <p className='text-lg font-medium text-black'>Total Recipes</p>
            </div>

            <div className='flex flex-col gap-1 bg-gray-200 rounded-md p-4 w-[250px]'>
            
            <CountUp className='font-bold text-black mt-2'
                    start={10}
                    end={50} 
                    suffix="+"
                    duration={3}
                />
                <p className='text-lg font-medium text-black'>Contributors</p>
            </div>

            <div className='flex flex-col gap-1 bg-gray-200 rounded-md p-4 w-[250px]'>
           
            <CountUp className='font-bold text-black mt-2'
                    start={100}
                    end={300} 
                    suffix="+"
                    duration={5}
                />
                <p className='text-lg font-medium text-black'>Recipes Added Per Month</p>
            </div>


            <div className='flex flex-col gap-1 bg-gray-200 rounded-md p-4 w-[250px]'>
            
            <CountUp className='font-bold text-black mt-2'
                    start={100}
                    end={200} 
                    suffix="+"
                    duration={5}
                />
                <p className='text-lg font-medium text-black'>Recipes Cooked or Tried</p>
            </div>
            </div>

        </div>
    );
};

export default Count;