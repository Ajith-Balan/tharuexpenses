import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connection from './connection.js';
import site from './router/siteRoutes.js';
import bill from './router/billRoutes.js';
import state from './router/stateRoutes.js'
dotenv.config();
connection()
const app = express();
app.use(cors());
app.use(express.json({limit: '50mb'}));
app.use('/api/v2/expenses', site);
app.use('/api/v2/bills', bill);
app.use('/api/v2/states', state);


const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});



