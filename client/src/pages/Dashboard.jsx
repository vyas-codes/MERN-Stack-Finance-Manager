import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {

    const navigate = useNavigate();

    const [finances, setFinances] = useState([]);

    const [summary, setSummary] = useState(null);

    const [formData, setFormData] = useState({
        title: '',
        amount: '',
        category: '',
    });

    const [editId, setEditId] = useState(null);

    const [category, setCategory] = useState('');

    const [sort, setSort] = useState('');

    const [page, setPage] = useState(1);

    const limit = 5;

    const token = localStorage.getItem('token');

    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };

    // LOGOUT

    const handleLogout = () => {

        localStorage.removeItem('token');

        navigate('/login');
    };

    // GET FINANCES

    const getFinances = async () => {

        try {

            const response = await axios.get(
                `http://localhost:8000/api/finance?category=${category}&sort=${sort}&page=${page}&limit=${limit}`,
                config
            );

            setFinances(response.data);

        } catch (error) {

            console.log(error.response?.data);
        }
    };

    // GET SUMMARY

    const getSummary = async () => {

        try {

            const response = await axios.get(
                'http://localhost:8000/api/finance/summary',
                config
            );

            setSummary(response.data);

        } catch (error) {

            console.log(error.response?.data);
        }
    };

    // CREATE

    const createFinance = async () => {

        try {

            await axios.post(
                'http://localhost:8000/api/finance',
                formData,
                config
            );

            getFinances();

            getSummary();

        } catch (error) {

            console.log(error.response?.data);
        }
    };

    // UPDATE

    const updateFinance = async () => {

        try {

            await axios.put(
                `http://localhost:8000/api/finance/${editId}`,
                formData,
                config
            );

            setEditId(null);

            getFinances();

            getSummary();

        } catch (error) {

            console.log(error.response?.data);
        }
    };

    // DELETE

    const deleteFinance = async (id) => {

        try {

            await axios.delete(
                `http://localhost:8000/api/finance/${id}`,
                config
            );

            getFinances();

            getSummary();

        } catch (error) {

            console.log(error.response?.data);
        }
    };

    // SUBMIT

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (editId) {

            updateFinance();

        } else {

            createFinance();
        }

        setFormData({
            title: '',
            amount: '',
            category: '',
        });
    };

    // CHANGE

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // EDIT

    const handleEdit = (finance) => {

        setEditId(finance._id);

        setFormData({
            title: finance.title,
            amount: finance.amount,
            category: finance.category,
        });
    };

    useEffect(() => {

        getFinances();

        getSummary();

    }, [category, sort, page]);

    return (

        <div style={{ padding: '30px' }}>

            <button
                onClick={handleLogout}
                style={{
                    marginBottom: '20px',
                    padding: '10px 20px',
                }}
            >
                Logout
            </button>

            <h1 style={{ color: 'black' }}>
                Finance Dashboard
            </h1>

            {

                summary && (

                    <h2 style={{ color: 'black' }}>
                        Total Expense:
                        ₹ {summary.totalExpense}
                    </h2>
                )
            }

            {/* FILTER */}

            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={{
                    padding: '10px',
                    marginRight: '10px',
                    color: 'black',
                }}
            >

                <option value="">
                    All Categories
                </option>

                <option value="Food">
                    Food
                </option>

                <option value="Travel">
                    Travel
                </option>

                <option value="Laundry">
                    Laundry
                </option>

            </select>

            {/* SORT */}

            <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                style={{
                    padding: '10px',
                    color: 'black',
                }}
            >

                <option value="">
                    Default Sort
                </option>

                <option value="amount">
                    Amount Asc
                </option>

                <option value="-amount">
                    Amount Desc
                </option>

            </select>

            <br /><br />

            {/* FORM */}

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="title"
                    placeholder="Title"
                    value={formData.title}
                    onChange={handleChange}
                    style={{
                        color: 'black',
                        display: 'block',
                        marginBottom: '10px',
                        padding: '10px',
                    }}
                />

                <input
                    type="number"
                    name="amount"
                    placeholder="Amount"
                    value={formData.amount}
                    onChange={handleChange}
                    style={{
                        color: 'black',
                        display: 'block',
                        marginBottom: '10px',
                        padding: '10px',
                    }}
                />

                <input
                    type="text"
                    name="category"
                    placeholder="Category"
                    value={formData.category}
                    onChange={handleChange}
                    style={{
                        color: 'black',
                        display: 'block',
                        marginBottom: '10px',
                        padding: '10px',
                    }}
                />

                <button
                    type="submit"
                    style={{
                        padding: '10px 20px',
                        marginBottom: '20px',
                    }}
                >
                    {editId ? 'Update Finance' : 'Add Finance'}
                </button>

            </form>

            {/* FINANCES */}

            {

                finances.map((finance) => (

                    <div
                        key={finance._id}
                        style={{
                            border: '1px solid black',
                            padding: '15px',
                            marginBottom: '10px',
                            color: 'black',
                        }}
                    >

                        <h3>{finance.title}</h3>

                        <p>
                            Amount: ₹ {finance.amount}
                        </p>

                        <p>
                            Category: {finance.category}
                        </p>

                        <button
                            onClick={() => handleEdit(finance)}
                            style={{
                                marginRight: '10px',
                            }}
                        >
                            Edit
                        </button>

                        <button
                            onClick={() =>
                                deleteFinance(finance._id)
                            }
                        >
                            Delete
                        </button>

                    </div>
                ))
            }

            {/* PAGINATION */}

            <div style={{ marginTop: '20px' }}>

                <button
                    onClick={() => {

                        if (page > 1) {
                            setPage(page - 1);
                        }
                    }}
                    style={{
                        marginRight: '10px',
                    }}
                >
                    Prev
                </button>

                <span style={{ color: 'black' }}>
                    Page {page}
                </span>

                <button
                    onClick={() => setPage(page + 1)}
                    style={{
                        marginLeft: '10px',
                    }}
                >
                    Next
                </button>

            </div>

        </div>
    );
};

export default Dashboard;