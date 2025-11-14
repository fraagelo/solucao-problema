import { Router, Request, Response } from 'express';
import { problemsData } from './problemRoutes'; // Importa dados de Problemas
import { solutionsData } from './solutionRoutes'; // Importa dados de Soluções
import { Problem, Solution, Entity } from '../types';

// Inicializa o Router do Express
const router = Router();

// Interface para a requisição de Match
interface MatchRequest {
    currentUserId: string;
    currentUserType: 'Problem' | 'Solution'; // O que o usuário está buscando
}

// ROTA POST: /api/match
router.post('/', (req: Request<{}, {}, MatchRequest>, res: Response) => {
    const { currentUserId, currentUserType } = req.body;

    if (!currentUserId || !currentUserType) {
        return res.status(400).json({ message: 'ID e Tipo do usuário atual são obrigatórios.' });
    }

    let potentialMatches: Entity[] = [];

    // Lógica principal: Se o usuário é um PROBLEMA, ele busca SOLUÇÕES, e vice-versa.
    if (currentUserType === 'Problem') {
        // Se o usuário é um problema, busca soluções
        potentialMatches = solutionsData;
    } else if (currentUserType === 'Solution') {
        // Se o usuário é uma solução, busca problemas
        potentialMatches = problemsData;
    } else {
        return res.status(400).json({ message: 'Tipo de usuário inválido.' });
    }

    // SIMULAÇÃO DA LÓGICA DE SWIPE/MATCH:
    // 1. Filtra a si mesmo (embora não seja totalmente necessário com a nossa lógica)
    // 2. Filtra matches que o usuário JÁ viu/deu swipe (lógica futura)
    // 3. Implementa a lógica de score (por enquanto, retorna o primeiro)

    // Por enquanto, apenas retorna o primeiro item disponível na lista
    const nextMatch = potentialMatches.find(match => match.userId !== currentUserId);

    if (nextMatch) {
        console.log(`Match encontrado para ${currentUserType}: ${nextMatch.title}`);
        return res.status(200).json(nextMatch);
    } else {
        // Retorna um status 204 No Content se não houver mais matches
        return res.status(204).send();
    }
});

export default router;