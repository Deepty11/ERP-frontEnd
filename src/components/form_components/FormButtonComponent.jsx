import React from 'react'
import Button from '../ui/Button'

const FormButtonComponent = ({
    handleReset,
    submitButtonTitle = 'Submit',
    cancelButtonTitle = 'Reset',
    isSubmittable = true,
}) => {
    return (
        <div className="flex flex-col-reverse sm:flex-row sm:items-center gap-3 pt-2">
            <Button
                type="reset"
                variant="secondary"
                onClick={handleReset}
                className="w-full sm:w-auto"
            >
                {cancelButtonTitle}
            </Button>
            <Button
                type="submit"
                variant="primary"
                disabled={!isSubmittable}
                className="w-full sm:w-auto"
            >
                {submitButtonTitle}
            </Button>
        </div>
    )
}

export default FormButtonComponent
