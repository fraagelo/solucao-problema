import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { Problem } from '../types';

// O array simula o banco de dados e PRECISA ser acessível por ambas as rotas
export const problemsData: Problem[] = []; 

// Inicializa o Router do Express
const router = Router();

// ROTA POST: /api/problems (Para criar um novo problema)
router.post('/', (req: Request<{}, {}, Problem>, res: Response) => {
    const newProblemData = req.body;

    if (!newProblemData.title || !newProblemData.description || !newProblemData.userId) {
        return res.status(400).json({ message: 'Título, descrição e ID do usuário são obrigatórios.' });
    }

    const newProblem: Problem = {
        ...newProblemData,
        id: uuidv4(),
        type: 'Problem',
        tags: newProblemData.tags || [],
        createdAt: new Date(),
        updatedAt: new Date(),
    };

    problemsData.push(newProblem);
    console.log(`Problema criado: ${newProblem.title}`);
    return res.status(201).json(newProblem);
});

// >>> NOVO: ROTA GET: /api/problems (Para listar todos os problemas)
router.get('/', (req: Request, res: Response) => {
    // 1. Simplesmente retorna o array completo de problemas
    // O Express converte automaticamente o array para JSON na resposta.
    console.log(`Retornando ${problemsData.length} problemas.`);
    return res.status(200).json(problemsData);
});

// Exporta o router para ser usado no server.ts
export default router;