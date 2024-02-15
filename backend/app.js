const express = require('express');
const app= express();
const mongoose = require('mongoose');

//Connect to DB
mongoose.connect('mongodb://localhost:27017/grs-db', { 
    useNewUrlParser: true, 
    useUnifiedTopology: true, 
});

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', ()=> console.log('Connected to DB'));

app.use(express.json());
app.use('/api/user', require('./routes/user.route'));
app.use('/api/project', require('./routes/project.route'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log(`Server started on port ${PORT}`));