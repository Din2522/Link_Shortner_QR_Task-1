const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const routes = require('./routes');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/linkshortener', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

app.use('/', routes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
