import React from 'react'
import { FaFileAlt } from 'react-icons/fa'

const DocumentInfo = () => {
    return (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-12 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-white border border-slate-200 text-slate-400">
                <FaFileAlt size={18} />
            </div>
            <p className="mt-3 text-sm font-medium text-slate-700">No documents uploaded yet</p>
            <p className="mt-1 text-xs text-slate-500">Documents attached to this profile will appear here.</p>
        </div>
    )
}

export default DocumentInfo
