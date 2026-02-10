const dns = require('node:dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const express = require('express');
require('dotenv').config();

const connectDb = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoute');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDb();

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

app.listen(7001, () => {
  console.log("Server is running on port 7001");
});
