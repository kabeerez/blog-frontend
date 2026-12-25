import { useRef, useState } from "react"
import api from "../lib/ky"
import { HTTPError } from "ky"
import { useNavigate } from "react-router-dom"

export default function Login() {
    const emailRef = useRef()
    const passwordRef = useRef()

    const [error,setError] = useState(null)
    const [isSubmitting, setIsSubmitting ] = useState(null)
    const navigate = useNavigate()
    const handleSubmit = async e => {
        e.preventDefault()
        setError(null)
        setIsSubmitting(true)

        try {
            const data = await api.post('/auth/login', { json: { 
                email: emailRef.current.value, 
                password: passwordRef.current.value 
            } }).json()
            localStorage.setItem('token', data.accessToken)
            navigate('/articles')
        } catch (error) {
            if (error instanceof HTTPError) {
                const message = error.data.message
                setError(message)
            }else{

                setError("Something went wrong!")
            }
        }finally{
            setIsSubmitting(false)
        }
    }
    return <>
        <h2>Login</h2>
        {error && (
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            )}
        
        
        <form class="login-form" onSubmit={handleSubmit}>
            <div class="form-group">
                <label for="email">Email</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="you@example.com"
                    autocomplete="email"
                    ref={emailRef}
                    required
                />
            </div>

            <div class="form-group">
                <label for="password">Password</label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    placeholder="••••••••"
                    autocomplete="current-password"
                    minlength="8"
                    ref={passwordRef}
                    required
                />
            </div>

            <button type="submit" disabled={isSubmitting? true: false}>{isSubmitting? 'Logging in...' : 'Log In'}</button>
        </form>
    </>


}