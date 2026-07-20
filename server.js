const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const useragent = require('express-useragent');
const urlRoutes = require('./routers/urlRouters');

dotenv.config();
const app = express();

app.use(express.json());
app.use(useragent.express());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));

app.use('/', urlRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));