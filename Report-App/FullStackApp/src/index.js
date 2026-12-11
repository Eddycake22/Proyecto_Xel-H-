import express from 'express';

// importe de las variables de entorno
import dotenv from "dotenv";
/* import { prismaClient } from './prisma/db.ts'; */
dotenv.config();
import userRouter from '../routes/usersRouter.js';

const app = express();
app.use(express.json())
app.use('/api/users', userRouter);
/* function getuser() {
  return pool.query('SELECT * FROM user')
    .then(resultado => {
      console.log(resultado.rows)
    })
    .catch(error => {
      console.error(error)
    })
}  */
// Alternativa con async/await
/* const insertUser = async () => {
  try {
    const result = await prismaClient.query('INSERT INTO public."user" (name, email, password)' + "VALUES ($1, $2, $3);", ['John Doe', 'john.doe@example.com', 'password123']);
    console.log('Usuario insertado correctamente');
  } catch (error) {
    console.error('Error al insertar el usuario:', error);
  }
}

const getuser = async () => {
  try {
    const resultado = await prismaClient.query('SELECT * FROM public."user"');
    console.log(resultado.rows);
    console.log("Consulta exitosa a la base de datos");
  } catch (error) {
    console.error(error)
  }
}
    getuser(); */
    /* insertUser(); */

const port = process.env.PORT || 3000

app.get('/', (request, response) => {
    response.json({'message': 'Hello, World!'});
});
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});


