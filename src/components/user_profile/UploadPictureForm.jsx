import React, { useState } from 'react'
import { FaUser } from 'react-icons/fa'
import FormButtonComponent from '../form_components/FormButtonComponent'
import { convertToBase64 } from '../../utils/FileUtils'

const UploadPictureForm = ({ onCancel, handleSubmit, handleChange }) => {
    const [displayFile, setDisplayFile] = useState(null)
    const [submittable, setSubmittable] = useState(false)

    const handleImageConversion = async (e) => {
        try {
            const base64Data = await convertToBase64(e.target.files[0])
            setDisplayFile(base64Data)
            setSubmittable(true)
        } catch (error) {
            console.log(error)
            setSubmittable(false)
        }
    }

    return (
        <form method="post" onSubmit={handleSubmit} className="space-y-5">
            <div className="flex flex-col items-center gap-4">
                <div className="h-40 w-40 rounded-full overflow-hidden border-2 border-slate-200 bg-slate-100 flex items-center justify-center">
                    {displayFile ? (
                        <img
                            className="h-full w-full object-cover"
                            src={`data:image/jpeg;base64,${displayFile}`}
                            alt="Preview"
                        />
                    ) : (
                        <FaUser className="text-slate-300" size={56} />
                    )}
                </div>

                <label className="w-full cursor-pointer">
                    <span className="sr-only">Choose profile picture</span>
                    <input
                        type="file"
                        accept="image/*"
                        className="block w-full text-sm text-slate-600 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer"
                        onChange={(e) => {
                            handleImageConversion(e)
                            handleChange(e)
                        }}
                    />
                </label>
            </div>

            <div className="flex justify-end pt-2 border-t border-slate-100">
                <FormButtonComponent
                    submitButtonTitle="Upload"
                    cancelButtonTitle="Cancel"
                    handleReset={onCancel}
                    isSubmittable={submittable}
                />
            </div>
        </form>
    )
}

export default UploadPictureForm
