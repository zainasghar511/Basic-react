import React, { useState } from 'react';

const App = () => {
  const [count, setCount] = useState(0);
  const [msg, setMsg] = useState('');

  const data = () => {
    const nextcount = count + 1;
    setCount(nextcount);
    if (nextcount === 100) {
      setMsg("🎉 You completed 100!");
    } else {
      setMsg("");
    }
  };

  return (
   
    <div className='h-screen w-full bg-slate-900 flex items-center justify-center font-sans'>
      
     
      <div className='bg-white p-8 rounded-2xl shadow-2xl text-center max-w-sm w-full mx-4 border border-gray-100'>
        
     
        <h1 className='text-6xl font-extrabold text-indigo-600 mb-4 tracking-tight transition-all duration-300'>
          {count}
        </h1>
        
   
        {msg && (
          <p className='text-green-600 font-semibold mb-6 bg-green-50 py-2 px-4 rounded-lg inline-block animate-bounce'>
            {msg}
          </p>
        )}
        
        
        <div className='flex flex-col gap-3 mt-4'>
          
          {/* Increase Button */}
          <button 
            onClick={data} 
            className='bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl shadow-md transition-all active:scale-95 text-lg'
          >
            Increase (+)
          </button>
          
          {/* Decrease & Reset Buttons (Side by Side) */}
          <div className='grid grid-cols-2 gap-3'>
            <button 
              onClick={() => {
                setCount(count - 1);
                setMsg(""); 
              }} 
              className='bg-amber-500 hover:bg-amber-600 text-white font-semibold py-2.5 px-4 rounded-xl shadow-sm transition-all active:scale-95'
            >
              Decrease (-)
            </button>
            
            <button 
              onClick={() => {
                setCount(0);
                setMsg("");
              }} 
              className='bg-rose-500 hover:bg-rose-600 text-white font-semibold py-2.5 px-4 rounded-xl shadow-sm transition-all active:scale-95'
            >
              Reset 🔄
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default App;