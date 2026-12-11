import express from 'express';
import dotenv from "dotenv";
import userRouter from '../routes/usersRouter.js';

dotenv.config();

const app = express();
app.use(express.json())
app.use('/api/users', userRouter);
const port = process.env.PORT || 3000

app.get('/', (request, response) => {
    response.json({'message': 'Hello, World!'});
});
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});


