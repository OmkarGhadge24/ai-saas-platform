import { FilePenLine, Sparkles } from 'lucide-react'
import { useState } from 'react';

const WriteArticles = () => {
  const articleLengthOptions = [
    { length: 500, value: 'short', text: 'Short (300-500 words)' },
    { length: 1000, value: 'medium', text: 'Medium (500-1000 words)' },
    { length: 1200, value: 'long', text: 'Long (1000+ words)' },
  ];
  const [selectedLength, setSelectedLength] = useState(articleLengthOptions[0]);
  const [input, setInput] = useState('');

  const onSubmitHandler = async (e) => {
    e.preventDefault();
  }

  return (
    <div className="flex items-start flex-wrap p-6 text-slate-700 h-full overflow-y-scroll gap-4">
      {/* Left Side */}
      <form onSubmit={onSubmitHandler} className="w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200">
        <div className="flex items-center gap-3 ">
          <Sparkles className='w-6 text-[#4a7aff]' />
          <h1 className='text-xl font-semibold'>Article Configuration</h1>
        </div>
        <p className='mt-6 text-sm font-medium'>Article Topic</p>
        <input onChange={(e) => setInput(e.target.value)} value={input} type='text' className='w-full p-2 px-3 mt-2 border text-sm border-gray-300 rounded-md focus:outline-none' placeholder='Enter article topic' required />
        <p className='mt-4 text-sm font-medium'>Article Length</p>
        <div className='flex flex-wrap gap-2 mt-3 sm:max-w-9/11'>
          {articleLengthOptions.map((option, idx) => (
            <span onClick={() => setSelectedLength(option)} key={idx} className={`text-xs px-4 py-1 border cursor-pointer rounded-full ${selectedLength.text == option.text ? 'bg-blue-50 text-blue-700' : 'text-gray-500 border-gray-500'}`}>
              {option.text}
            </span>
          ))}
        </div>
        <br />
        <button className='w-full flex justify-center items-center gap-2 bg-linear-to-r from-[#226bff] to-[#72b4ff] text-white px-4 py-2 mt-4 text-sm rounded-lg cursor-pointer'>
          <FilePenLine className='w-5' />Generate Article
        </button>
      </form>

      {/* Right Side */}
      <div className='w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200 flex flex-col min-h-96 max-h-[600px]'>
        <div className="flex items-center gap-3 ">
          <FilePenLine className='w-5 h-5 text-[#4a7aff]' />
          <h1 className='text-xl font-semibold'>Generated Article</h1>
        </div>
        <div className='flex-1 flex justify-center items-center'>
          <div className='text-sm flex flex-col items-center gap-5 text-gray-400'>
            <FilePenLine className='w-8 h-8' />
            <p>Enter a topic and click "Generate article" to get started</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WriteArticles