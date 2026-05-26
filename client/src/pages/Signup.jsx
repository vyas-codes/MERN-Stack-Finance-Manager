import { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const Signup = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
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

            await axios.post(
                'http://localhost:8000/api/auth/register',
                formData
            );

            alert('Signup Successful');

            navigate('/login');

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
                Signup
            </h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    value={formData.name}
                    onChange={handleChange}
                    style={{
                        color: 'black',
                        padding: '10px',
                        marginBottom: '10px',
                        display: 'block',
                    }}
                />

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
                    Signup
                </button>

            </form>

            <p style={{ color: 'black' }}>

                Already have an account?

                <Link to="/login">
                    Login
                </Link>

            </p>

        </div>
    );
};

export default Signup;