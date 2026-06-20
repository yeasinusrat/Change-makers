const express = require('express');
const cors = require('cors'); // 1. Add this line
const app = express();

// 2. Add this line BEFORE your route definitions to allow your frontend to connect
app.use(cors({ origin: 'http://localhost:5173' })); 

app.use(express.json());

// Your database connection and routes continue down here...