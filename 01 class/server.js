// import express from 'express';
// import dotenv from 'dotenv';

// dotenv.config();

// const app = express();
// const PORT =  3000 || process.env.PORT;

// console.log(process.env.PORT);

// app.get('/', (req, res) => {
//     console.log("logging request", req);
//     res.send('Hello World');
// });

// app.listen(PORT,() => {
//     console.log(`Server is running on port ${PORT}`);
// })


import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import connection_db from './utils/db.js';

connection_db();
const app = express();
const port = process.env.PORT || 3000;
console.log(process.env.PORT);

app.get('/', (req, res) => {
    res.send(" MY Name is Abdul Rehman ");
})

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});