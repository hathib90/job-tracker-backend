const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

// require('dotenv').config();

const app = express();
app.use(express.json());

const port = process.env.PORT || 3000;
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/jobTrackerDB';

mongoose.connect
(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true }
).then(() => {
  console.log('Connected to MongoDB');
} ).catch(err => {
  console.error('Failed to connect to MongoDB', err);
}
);



app.listen(port, () => {
  console.log(`Server is listening at ${port}`);
});
