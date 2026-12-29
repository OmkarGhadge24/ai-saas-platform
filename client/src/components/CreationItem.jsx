import { useState } from "react"
import Markdown from 'react-markdown'

const CreationItem = ({ item }) => {
    const [expanded, setExpanded] = useState(false)
    return (
        <div
            onClick={() => setExpanded(!expanded)}
            className="w-full p-4 text-sm bg-white border border-gray-200 rounded-lg cursor-pointer"
        >
            <div className="flex justify-between items-start gap-4">
                <div className="min-w-0">
                    <h2>{item.prompt}</h2>
                    <p className="text-gray-500">
                        {item.type} - {new Date(item.created_at).toLocaleDateString()}
                    </p>
                </div>

                <span className="shrink-0 bg-[#eff6ff] border border-[#bfdbfe] text-[#1e40af] px-4 py-1 rounded-full">
                    {item.type}
                </span>
            </div>

            {expanded && (
                item.type === "image" ? (
                    <img
                        src={item.content}
                        alt="image"
                        className="mt-3 w-full max-w-md"
                    />
                ) : (
                    <div className="mt-3 max-h-72 overflow-y-auto text-sm text-slate-700">
                        <div className="reset-tw">
                            <Markdown>{item.content}</Markdown>
                        </div>
                    </div>
                )
            )}
        </div>
    )
}

export default CreationItem