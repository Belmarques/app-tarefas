import fastifyJwt from '@fastify/jwt';
import fastifySwagger from '@fastify/swagger';
import fastifySwaggerUi from '@fastify/swagger-ui';
import fastify from 'fastify';
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from 'fastify-type-provider-zod';
import { ZodError } from 'zod';
import { userRouter } from './controller/router';
import { env } from './env/env';
import { AppError } from './services/error/http-mapper-error';

export const app = fastify().withTypeProvider<ZodTypeProvider>();

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);
app.register(fastifyJwt, {
  secret: env.JWT_SECRET, // string secreta
  sign: {
    expiresIn: '7d',
  },
});
app.register(fastifySwagger, {
  openapi: {
    info: {
      title: 'API de Task',
      description: 'Documentação da API de Task usando fastify',
      version: '1.0.0',
    },
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
  // Importante adicionar para fazer o parse do schema
  transform: jsonSchemaTransform,
});

app.register(fastifySwaggerUi, {
  routePrefix: '/docs',
});

app.register(userRouter);

app.setErrorHandler((error, _request, reply) => {
  if (error instanceof AppError) {
    return reply.status(error.statusCode).send({
      message: error.message,
      code: error.code || 'APP_ERROR',
    });
  }
  if (error instanceof ZodError) {
    reply.status(400).send({
      message: 'Validation Error',
      issues: error.format(),
    });
  }
  return reply.status(500).send({
    message: 'Internal server error',
    code: 'INTERNAL_SERVER_ERROR',
  });
});
