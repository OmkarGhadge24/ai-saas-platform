import { FileText, Sparkles } from "lucide-react";
import { useState } from "react";

const BlogTitles = () => {
  const blogCategories = [
    'General',
    'Technology',
    'Health',
    'Finance',
    'Travel',
    'Food',
    'Lifestyle',
    'Education',
  ];
  const [selectedCategory, setSelectedCategory] = useState(blogCategories[0]);
  const [input, setInput] = useState('');

  const onSubmitHandler = async (e) => {
    e.preventDefault();
  }
  return (
    <div className="flex items-start flex-wrap p-6 text-slate-700 h-full overflow-y-scroll gap-4">
      {/* Left Side */}
      <form onSubmit={onSubmitHandler} className="w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200">
        <div className="flex items-center gap-3 ">
          <Sparkles className='w-6 text-[#8e37eb]' />
          <h1 className='text-xl font-semibold'>AI Title Generator</h1>
        </div>
        <p className='mt-6 text-sm font-medium'>Keyword</p>
        <input onChange={(e) => setInput(e.target.value)} value={input} type='text' className='w-full p-2 px-3 mt-2 border text-sm border-gray-300 rounded-md focus:outline-none' placeholder='Enter title' required />
        <p className='mt-4 text-sm font-medium'>Category</p>
        <div className='flex flex-wrap gap-2 mt-3 sm:max-w-9/11'>
          {blogCategories.map((option, idx) => (
            <span onClick={() => setSelectedCategory(option)} key={idx} className={`text-xs px-4 py-1 border cursor-pointer rounded-full ${selectedCategory == option ? 'bg-purple-50 text-purple-700' : 'text-gray-500 border-gray-500'}`}>
              {option}
            </span>
          ))}
        </div>
        <br />
        <button className='w-full flex justify-center items-center gap-2 bg-linear-to-r from-[#c341f6] to-[#8e37eb] text-white px-4 py-2 mt-4 text-sm rounded-lg cursor-pointer'>
          <FileText className='w-5' />Generate Title
        </button>
      </form>

      {/* Right Side */}
      <div className='w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200 flex flex-col min-h-96'>
        <div className="flex items-center gap-3 ">
          <FileText className='w-5 h-5 text-[#8e37eb]' />
          <h1 className='text-xl font-semibold'>Generated Titles</h1>
        </div>
        <div className='flex-1 flex justify-center items-center'>
          <div className='text-sm flex flex-col items-center gap-5 text-gray-400'>
            <FileText className='w-8 h-8' />
            <p>Enter a topic and click "Generate title" to get started</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BlogTitles