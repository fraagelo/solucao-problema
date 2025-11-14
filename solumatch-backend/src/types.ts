// Define o tipo básico que será comum a Problemas e Soluções
export interface Entity {
    id: string;
    userId: string; // ID do usuário que criou o item
    title: string;
    description: string;
    tags: string[];
    createdAt: Date;
    updatedAt: Date;
}

// Interface para a entidade Problema
export interface Problem extends Entity {
    type: 'Problem';
    severity: 'Low' | 'Medium' | 'High'; // Nível de urgência do problema
    location: string;
}

// Interface para a entidade Solução
export interface Solution extends Entity {
    type: 'Solution';
    expertiseLevel: 'Junior' | 'Pleno' | 'Senior'; // Nível de experiência da solução
    costRange: string; // Ex: 'R$100-R$500'
}