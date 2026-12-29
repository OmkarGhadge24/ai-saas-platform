import { ImagePlus, Sparkles } from 'lucide-react'
import { useState } from 'react';

const GenerateImages = () => {
  const imageStyle = [
    'Ghibli',
    'Anime',
    'Realistic',
    'Cyberpunk',
    'Fantasy',
    'Cartoon',
    '3D style',
    'Fantasy'
  ];
  const [selectedStyle, setSelectedStyle] = useState(imageStyle[0]);
  const [input, setInput] = useState('');
  const [publish, setPublish] = useState(false);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
  }
  return (
    <div className="flex items-start flex-wrap p-6 text-slate-700 h-full overflow-y-scroll gap-4">
      {/* Left Side */}
      <form onSubmit={onSubmitHandler} className="w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200">
        <div className="flex items-center gap-3 ">
          <Sparkles className='w-6 text-[#00ad25]' />
          <h1 className='text-xl font-semibold'>AI Image Generator</h1>
        </div>
        <p className='mt-6 text-sm font-medium'>Describe Your Image</p>
        <textarea onChange={(e) => setInput(e.target.value)} value={input} rows={4} className='w-full p-2 px-3 mt-2 border text-sm border-gray-300 rounded-md focus:outline-none' placeholder='Describe what you want to see in image' required />
        <p className='mt-4 text-sm font-medium'>Style</p>
        <div className='flex flex-wrap gap-2 mt-3 sm:max-w-9/11'>
          {imageStyle.map((option, idx) => (
            <span onClick={() => setSelectedStyle(option)} key={idx} className={`text-xs px-4 py-1 border cursor-pointer rounded-full ${selectedStyle == option ? 'bg-green-50 text-green-700' : 'text-gray-500 border-gray-500'}`}>
              {option}
            </span>
          ))}
        </div>
        <div className='my-6 flex items-center gap-2'>
          <label className='relative cursor-pointer'>
            <input type="checkbox" onChange={(e) => setPublish(e.target.checked)} checked={publish} className='sr-only peer' />
            <div className='w-9 h-5 bg-slate-300 rounded-full peer-checked:bg-green-500 transition'></div>
            <span className='absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition peer-checked:translate-x-4'></span>
          </label>
          <p>Make this image public</p>
        </div>
        <button className='w-full flex justify-center items-center gap-2 bg-linear-to-r from-[#00ad25] to-[#04ff50] text-white px-4 py-2 mt-4 text-sm rounded-lg cursor-pointer'>
          <ImagePlus className='w-5' />Generate Image
        </button>
      </form>

      {/* Right Side */}
      <div className='w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200 flex flex-col min-h-96'>
        <div className="flex items-center gap-3 ">
          <ImagePlus className='w-5 h-5 text-[#00ad25]' />
          <h1 className='text-xl font-semibold'>Generated Image</h1>
        </div>
        <div className='flex-1 flex justify-center items-center'>
          <div className='text-sm flex flex-col items-center gap-5 text-gray-400'>
            <ImagePlus className='w-8 h-8' />
            <p>Enter a topic and click "Generate image" to get started</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GenerateImages