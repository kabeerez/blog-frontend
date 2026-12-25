import { HTTPError } from "ky";
import { useState } from "react";
import api from "../lib/ky";

export default function SignupForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
    });
    const handleChange = e => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }
    const handleSubmit = async e => {
        e.preventDefault()
        console.log("submitted form:", formData)
        try {
            const data = await api.post('/auth/register', { json: formData }).json()
            return data;
        } catch (error) {
            if (error instanceof HTTPError) {
                return 'error when receiving response';
            }
            return 'error something went wrong'
        }
    }
    return (
        <form onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: '0 auto' }}>
            <div style={{ marginBottom: '12px' }}>
                <label htmlFor="name" style={{ display: 'block', marginBottom: '4px' }}>
                    Name
                </label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    style={{ width: '100%', padding: '8px' }}
                />
            </div>

            <div style={{ marginBottom: '12px' }}>
                <label htmlFor="email" style={{ display: 'block', marginBottom: '4px' }}>
                    Email
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    style={{ width: '100%', padding: '8px' }}
                />
            </div>

            <div style={{ marginBottom: '16px' }}>
                <label htmlFor="password" style={{ display: 'block', marginBottom: '4px' }}>
                    Password
                </label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    style={{ width: '100%', padding: '8px' }}
                />
            </div>

            <button type="submit" style={{ padding: '10px 16px', cursor: 'pointer' }}>
                Submit
            </button>
        </form>
    )

}