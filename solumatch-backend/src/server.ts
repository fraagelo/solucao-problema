import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
// Importar todos os módulos de rotas
import problemRoutes from './routes/problemRoutes'; 
import solutionRoutes from './routes/solutionRoutes'; 
import matchRoutes from './routes/matchRoutes'; // NOVO: Importar rotas de Match

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// MIDDLEWARES
app.use(express.json());
app.use(cors());

// ROTAS DA API
app.use('/api/problems', problemRoutes);
app.use('/api/solutions', solutionRoutes);
app.use('/api/match', matchRoutes); // NOVO: Conectar rotas de Match

// ROTA DE TESTE (continua na raiz)
app.get('/', (req: Request, res: Response) => {
  res.send({ message: 'SoluMatch Backend API Online!' });
});

// Inicialização do servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});