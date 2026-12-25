import { useRef } from "react"
import api from "../lib/ky"
import { HTTPError } from "ky"

export default function Login() {
    const emailRef = useRef()
    const passwordRef = useRef()


    const handleSubmit = async e => {
        e.preventDefault()
        try {
            const data = await api.post('/auth/login', { json: { email: emailRef.current.value, password: passwordRef.current.value } }).json()
            return data;
        } catch (error) {
            if (error instanceof HTTPError) {
                return 'error when receiving response';
            }
            return 'error something went wrong'
        }
    }
    return <>
        <h2>Login</h2>
        <form class="login-form" onSubmit={handleSubmit}>
            <h2>Sign In</h2>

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

            <button type="submit">Log In</button>
        </form>
    </>


}