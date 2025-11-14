import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { Solution } from '../types'; // Importa a interface Solution

// Array para simular um banco de dados em memória para Soluções
export const solutionsData: Solution[] = [];

// Inicializa o Router do Express
const router = Router();

// ROTA POST: /api/solutions (Para criar uma nova solução)
router.post('/', (req: Request<{}, {}, Solution>, res: Response) => {
    // A requisição espera um objeto do tipo 'Solution' no corpo
    const newSolutionData = req.body;

    // Validação básica (campos obrigatórios)
    if (!newSolutionData.title || !newSolutionData.description || !newSolutionData.userId) {
        return res.status(400).json({ message: 'Título, descrição e ID do usuário são obrigatórios.' });
    }

    // Criação do objeto completo da Solução com metadados
    const newSolution: Solution = {
        ...newSolutionData,
        id: uuidv4(), // Gera um ID único
        type: 'Solution',
        tags: newSolutionData.tags || [],
        createdAt: new Date(),
        updatedAt: new Date(),
    };
    
    // Simulação de salvamento
    solutionsData.push(newSolution);

    // Resposta de sucesso (código 201 Created)
    console.log(`Solução criada: ${newSolution.title}`);
    return res.status(201).json(newSolution);
});

// ROTA GET: /api/solutions (Para listar todas as soluções)
router.get('/', (req: Request, res: Response) => {
    // Retorna o array completo de soluções
    console.log(`Retornando ${solutionsData.length} soluções.`);
    return res.status(200).json(solutionsData);
});

// Exporta o router para ser usado no server.ts
export default router;