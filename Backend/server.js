const express = require('express');
const mongoose = require('mongoose'); // MongoDB ODM
const userRouter = require("./routes/userRoute");
const todoRouter = require('./routes/todoRoute');
const cors = require('cors');


const app = express();
const PORT = 3000;
app.use(cors());
// Middleware to parse JSON
app.use(express.json());

// MongoDB connection URI
const MONGO_URI = 'mongodb+srv://chideracalistus:economic00@cluster0.aryyobw.mongodb.net/alpha'; // Change to your DB name

// Connect to MongoDB
mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => {
    console.log('✅ MongoDB connected successfully');

    // Start server after DB is connected
    app.listen(PORT, () => {
        console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });
})
.catch(err => {
    console.error('❌ MongoDB connection error:', err.message);
});



// Routes
app.use('/api/users', userRouter);
app.use('/api/todos', todoRouter);

app.get('/', (req, res) => {
    res.send('Todo API is running.....');
});

app.get('/display', (req, res) => {
    res.send('Hello everyone am happy');
    console.log("Hello everyone we are happy");
});
