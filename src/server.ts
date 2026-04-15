import express, { Express } from 'express';
import colors from 'colors';
import cors, { CorsOptions } from 'cors';
import morgan from 'morgan';
import router from './router';
import db from './config/db';

// Conectar a base de datos
async function connectDB() {
  try {
    await db.authenticate();
    db.sync();
    console.log(colors.blue('Conexion exitosa a la BD'));
  } catch (error) {
    console.log(error);
    console.log(colors.red.bold('Hubo un error al conectar a la BD'));
  }
}

connectDB();

const server: Express = express();

// Permitir conexiones
const corsOptions: CorsOptions = {
  origin: function (origin, callback) {
    if (origin === process.env.FRONTEND_URL) {
      callback(null, true);
    } else {
      callback(new Error('Error de CORS'));
    }
  },
};
server.use(cors(corsOptions));

server.use(express.json());
server.use(morgan('dev'));

server.use('/api/products', router);

export default server;
