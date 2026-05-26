const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB=require('./config/db')
dotenv.config();
const app = express();
const errorHandler = require('./middlewares/errorMiddleware');
//const port = process.env.PORT || 5000;
const port = 8000;
connectDB();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api/auth',require('./routes/authRoutes'));
app.use('/api/finance',require('./routes/financeRoutes'));

app.get("/", (req, res) => {
    res.send("Backend API is running");
});
app.use(errorHandler);
app.listen(port, '0.0.0.0', () => {
    console.log(`Server is running on port ${port}`);
});