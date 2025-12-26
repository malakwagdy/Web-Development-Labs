const mongoose = require('mongoose');
const express = require('express');
const app = express();
const courseRouter = require('./routes/courseRouter');

app.use(express.json());

const uri = 'mongodb+srv://malakelkerdawy_db_user:YX8Pph2GrwjEivj4@cluster0.rcnmlmb.mongodb.net/?appName=Cluster0'

const databaseConnect = async () => {
    try {
        await mongoose.connect(uri);
        console.log('Successfully Connected to MongoDB');
    } catch (error) {
        console.error('Connection error:', error);
    }
}

databaseConnect();

app.use('/courses', courseRouter);

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});