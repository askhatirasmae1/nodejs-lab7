import swaggerUi from 'swagger-ui-express';

const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'API de Bibliothèque',
    version: '1.0.0',
    description: "API RESTful pour la gestion d'une bibliothèque"
  },
  servers: [
    {
      url: '/api/v1',
      description: 'Serveur de développement'
    }
  ],
  paths: {
    '/auteurs': {
      get: {
        summary: 'Récupérer tous les auteurs',
        responses: {
          '200': {
            description: 'Liste des auteurs'
          }
        }
      },
      post: {
        summary: 'Créer un nouvel auteur',
        responses: {
          '201': {
            description: 'Auteur créé'
          }
        }
      }
    }
  }
};

export const setupSwagger = (app: any) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
};