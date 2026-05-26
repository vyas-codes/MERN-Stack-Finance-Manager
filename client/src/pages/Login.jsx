import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(
                'http://localhost:8000/api/auth/login',
                formData
            );

            localStorage.setItem(
                'token',
                response.data.token
            );

            alert('Login Successful');

            navigate('/dashboard');

        } catch (error) {

            console.log(error.response?.data);

            alert(
                error.response?.data?.message ||
                'Something went wrong'
            );
        }
    };

    return (

        <div style={{ padding: '30px' }}>

            <h1 style={{ color: 'black' }}>
                Login
            </h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={handleChange}
                    style={{
                        color: 'black',
                        padding: '10px',
                        marginBottom: '10px',
                        display: 'block',
                    }}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={formData.password}
                    onChange={handleChange}
                    style={{
                        color: 'black',
                        padding: '10px',
                        marginBottom: '10px',
                        display: 'block',
                    }}
                />

                <button
                    type="submit"
                    style={{
                        padding: '10px 20px',
                        marginBottom: '20px',
                    }}
                >
                    Login
                </button>

            </form>

            <p style={{ color: 'black' }}>

                Don't have an account?

                <Link to="/signup">
                    Signup
                </Link>

            </p>

        </div>
    );
};

export default Login;