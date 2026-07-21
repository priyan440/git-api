const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(bodyParser.json());

mongoose.connect(
 "mongodb+srv://priyankvp210_db_user:l33Y8JE40YnU6HLS@cluster0.qvzzqzp.mongodb.net/?appName=Cluster0"
)
.then(() => console.log("MongoDB Atlas Connected"))
.catch(err => console.log(err));

const itemRoutes = require('./routes/routes');

app.use('/api/items', itemRoutes);

app.listen(5000, () => {
    console.log("Server running on port 5000");
});