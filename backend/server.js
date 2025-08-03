// backend/server.js
import express from 'express';
import mongoose from 'mongoose';
import userRoutes from './routes/userRoutes.js';

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);

// Connect to MongoDB
mongoose.connect('mongodb+srv://piyushsahare122:OgRNYX5bbdqZc0g0@cluster0.bqdtn.mongodb.net/APP2')
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));