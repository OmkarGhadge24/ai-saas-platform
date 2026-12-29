import { ImageOff, Sparkles } from "lucide-react";
import { useState } from "react";

const RemoveBackground = () => {
  const [input, setInput] = useState('');

  const onSubmitHandler = async (e) => {
    e.preventDefault();
  }
    return (
    <div className="flex items-start flex-wrap p-6 text-slate-700 h-full overflow-y-scroll gap-4">
      {/* Left Side */}
      <form onSubmit={onSubmitHandler} className="w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200">
        <div className="flex items-center gap-3 ">
          <Sparkles className='w-6 text-[#ff4938]' />
          <h1 className='text-xl font-semibold'>Background Remover</h1>
        </div>
        <p className='mt-6 text-sm font-medium'>Upload Image</p>
        <input type="file" accept="image/*" onChange={(e) => setInput(e.target.files[0])} className='w-full p-2 px-3 mt-2 border text-sm border-gray-300 rounded-md focus:outline-none text-gray-600' required />
        <p className='mt-2 text-xs font-light text-gray-500'>Supports JPG, PNG, and other image formats</p>
        <button className='w-full flex justify-center items-center gap-2 bg-linear-to-r from-[#f6ab41] to-[#ff4938] text-white px-4 py-2 mt-4 text-sm rounded-lg cursor-pointer'>
          <ImageOff className='w-5' />Remove Background
        </button>
      </form>

      {/* Right Side */}
      <div className='w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200 flex flex-col min-h-96'>
        <div className="flex items-center gap-3 ">
          <ImageOff className='w-5 h-5 text-[#ff4938]' />
          <h1 className='text-xl font-semibold'>Processed Image</h1>
        </div>
        <div className='flex-1 flex justify-center items-center'>
          <div className='text-sm flex flex-col items-center gap-5 text-gray-400'>
            <ImageOff className='w-8 h-8' />
            <p>Enter a topic and click "Remove background" to get started</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RemoveBackground