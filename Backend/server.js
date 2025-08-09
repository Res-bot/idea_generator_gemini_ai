require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const cors = require('cors') //CROSS ORIGIN RESOURCE SHARING
const ideaRoutes = require('./routes/ideaRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/ideas', ideaRoutes)

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
  app.listen(process.env.PORT, ()=> console.log(`Server is running on http://localhost:${process.env.PORT}`))
})
.catch(err=> console.error(err))

