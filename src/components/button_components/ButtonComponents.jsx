import React from 'react'
import Button from '../ui/Button'

const DeclineButton = ({ title, value, action }) => {
    return (
        <Button
            variant="danger-soft"
            size="sm"
            name={title}
            value={value}
            onClick={action}
        >
            {title}
        </Button>
    )
}

const ApproveButton = ({ title, value, action }) => {
    return (
        <Button
            variant="success-soft"
            size="sm"
            name={title}
            value={value}
            onClick={action}
        >
            {title}
        </Button>
    )
}

const DeleteButton = ({ title, value, action }) => {
    return (
        <Button
            variant="warning"
            size="sm"
            name={title}
            value={value}
            onClick={action}
        >
            {title}
        </Button>
    )
}

export { ApproveButton, DeclineButton, DeleteButton }
