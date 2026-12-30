import React, { useEffect, useState } from 'react'
import userService from '../services/UserService'
import SpinnerComponent from '../components/common_components/SpinnerComponent'
import EmptyViewComponent from '../components/common_components/EmptyViewComponent'
import CardHeaderComponent from '../components/card/CardHeaderComponent'
import Searchbar from '../components/common_components/Searchbar'
import { useNavigate } from 'react-router'
import { useHerobar } from '../components/HerobarProvider'
import { toast } from 'react-toastify'
import { Badge, Button, Card, CardBody, DataTable, PageContainer } from '../components/ui'

const UserList = () => {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [searchQuery, setSearchQuery] = useState('')
    const [filteredUsers, setFilteredUsers] = useState([])
    const navigate = useNavigate()

    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'))

    const { updateHerobar } = useHerobar()

    useEffect(() => {
        updateHerobar('Users')

        if (users.length != 0) {
            return
        }

        getAllUsers()

        return () => updateHerobar('', '', null)
    }, [users])

    const getAllUsers = async () => {
        try {
            const userList = await userService.getUserList()
            setUsers(userList)
            setFilteredUsers(userList)
            setLoading(false)
        } catch (error) {
            console.log(error)
            setError(error)
            setLoading(false)
        }
    }

    const handleChangeInSearchbar = (e) => {
        console.log(e.target.value)
        setSearchQuery(e.target.value)

        setFilteredUsers(search(users))
    }

    const search = (data) => {
        const result = data.filter((user) =>
            user.username.toLowerCase().includes(searchQuery)
            || user.firstName.toLowerCase().includes(searchQuery)
            || user.lastName.toLowerCase().includes(searchQuery)
            || user.role.toLowerCase().includes(searchQuery)
        )

        return result
    }

    const handleDelete = async (user) => {
        const confirmed = window.confirm('Are you sure you want to delete the user?')

        if (confirmed) {
            const data = await userService.deleteUserById(user?.id)
            toast.success(data?.message)
            getAllUsers()
        }
    }

    const renderActions = (row) => (
        <div className="flex items-center gap-2 flex-wrap">
            <Button
                variant="secondary"
                size="sm"
                onClick={() => navigate('/user-details?id=' + row.id)}
            >
                View
            </Button>
            {loggedInUser?.id != row.id && (
                <Button
                    variant="danger-soft"
                    size="sm"
                    onClick={() => handleDelete(row)}
                >
                    Delete
                </Button>
            )}
        </div>
    )

    const columns = [
        {
            key: 'id',
            header: 'ID',
            cellClassName: 'w-16 font-medium text-slate-500',
        },
        {
            key: 'username',
            header: 'Username',
            cellClassName: 'font-medium text-slate-900',
        },
        {
            key: 'fullName',
            header: 'Full Name',
            render: (row) => row.firstName + row.lastName,
        },
        {
            key: 'role',
            header: 'Role',
            render: (row) => <Badge>{row.role}</Badge>,
        },
        {
            key: 'actions',
            header: 'Action',
            align: 'right',
            headerClassName: 'text-right',
            cellClassName: 'w-44',
            render: (row) => (
                <div className="flex justify-end">{renderActions(row)}</div>
            ),
        },
    ]

    const tableContent = () => (
        <PageContainer>
            <Card>
                <CardHeaderComponent
                    title="Overview"
                    subtitle={`${filteredUsers.length} user${filteredUsers.length === 1 ? '' : 's'}`}
                />
                <CardBody className="space-y-4">
                    <Searchbar
                        searchQuery={searchQuery}
                        handleChange={handleChangeInSearchbar}
                        placeholder="Search users..."
                    />
                    <DataTable
                        columns={columns}
                        rows={filteredUsers}
                        renderMobileCard={(row) => (
                            <div className="space-y-3">
                                <div className="flex items-start justify-between gap-2">
                                    <div className="min-w-0">
                                        <p className="text-sm font-semibold text-slate-900 truncate">
                                            {row.username}
                                        </p>
                                        <p className="text-xs text-slate-500 truncate">
                                            {row.firstName + row.lastName}
                                        </p>
                                    </div>
                                    <Badge>{row.role}</Badge>
                                </div>
                                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                                    <span className="text-xs text-slate-400">ID #{row.id}</span>
                                    {renderActions(row)}
                                </div>
                            </div>
                        )}
                    />
                </CardBody>
            </Card>
        </PageContainer>
    )

    if (loading) {
        return <SpinnerComponent />
    }

    return users.length === 0 ? (
        <PageContainer>
            <EmptyViewComponent message="No User found" />
        </PageContainer>
    ) : (
        tableContent()
    )
}

export default UserList
