
import app from './app.js';
import connectToDatabase from './db/index.js';
import dotenv from 'dotenv';

const PORT = process.env.PORT || 5000 ;

dotenv.config(
  {
    path: './.env'
  }
);

connectToDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`⚙️ Server is running on Port : ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("MONGODB CONNECTION FAILED!!! ", err);
  });
