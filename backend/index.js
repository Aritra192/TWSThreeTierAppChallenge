require('dotenv').config();  // dotenv load করা

const express = require("express");
const cors = require("cors");
const connection = require("./db");
const tasks = require("./routes/tasks");

const app = express();

// Database connect
connection();

app.use(express.json());
app.use(cors());

app.get('/ok', (req, res) => {
    res.status(200).send('ok')
})

app.use("/api/tasks", tasks);

const port = process.env.PORT || 3500;
app.listen(port, () => console.log(`Listening on port ${port}...`));

