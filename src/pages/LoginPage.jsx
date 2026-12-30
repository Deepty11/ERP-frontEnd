import React, { useState } from 'react'
import { FaLayerGroup, FaLock } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import loginService from '../services/LoginService'
import { useAuth } from '../components/AuthProvider'
import UserService from '../services/UserService'
import { toast } from 'react-toastify'
import { Button, Card, FieldWrapper } from '../components/ui'

const LoginPage = () => {
    const navigate = useNavigate()
    const { login, loggedInUsername, authLoggedInUser } = useAuth()

    const initialLoginState = {
        username: '',
        password: '',
    }

    const [loginData, setLoginData] = useState(initialLoginState)
    const [error, setError] = useState('')

    const handleChange = (e) => {
        let { name, value } = e.target
        setLoginData({ ...loginData, [name]: value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!loginData.username || !loginData.password) {
            setError('Required!')
            toast.error('Username & Password Required!')
            return
        } else {
            setError('')
        }

        await signIn()
    }

    const signIn = async () => {
        try {
            const result = await loginService.login(loginData)

            if (result?.success) {
                login(result?.token)

                const loggedInUser = await UserService.getUserByUsername(loggedInUsername())
                authLoggedInUser(loggedInUser)

                navigate('/dashboard')
            } else {
                toast.error(result?.message)
            }
        } catch (e) {
            console.log(e)
            toast.error(e)
            setLoginData(initialLoginState)
        }
    }

    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 via-indigo-50/40 to-slate-100 flex items-center justify-center p-4 sm:p-6">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-600/20">
                        <FaLayerGroup size={20} />
                    </div>
                    <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
                        ERP <span className="text-indigo-600">Portal</span>
                    </h1>
                    <p className="mt-1.5 text-sm text-slate-500">
                        Sign in to manage your workspace
                    </p>
                </div>

                <Card className="p-6 sm:p-8 shadow-card-hover">
                    <div className="flex items-center gap-2 mb-6 pb-4 border-b border-slate-100">
                        <FaLock className="text-indigo-600 text-sm" />
                        <h2 className="text-base font-semibold text-slate-900">Account Sign In</h2>
                    </div>

                    <form method="post" onSubmit={handleSubmit} className="space-y-5">
                        <FieldWrapper
                            label="Username"
                            required
                            hint="Please enter your username"
                            error={error && error.includes('Required') && !loginData.username ? error : ''}
                        >
                            <input
                                className="ui-input"
                                type="text"
                                name="username"
                                value={loginData?.username}
                                onChange={handleChange}
                                placeholder="Enter username"
                                autoComplete="username"
                            />
                        </FieldWrapper>

                        <FieldWrapper
                            label="Password"
                            required
                            hint="Please enter your password"
                            error={error && error.includes('Required') && !loginData.password ? error : ''}
                        >
                            <input
                                className="ui-input"
                                type="password"
                                name="password"
                                value={loginData?.password}
                                onChange={handleChange}
                                placeholder="Enter password"
                                autoComplete="current-password"
                            />
                        </FieldWrapper>

                        <div className="pt-2">
                            <Button type="submit" variant="primary" size="lg" fullWidth>
                                Sign In
                            </Button>
                        </div>
                    </form>
                </Card>

                <p className="mt-6 text-center text-xs text-slate-400">
                    Enterprise Resource Planning Workspace
                </p>
            </div>
        </div>
    )
}

export default LoginPage
