import fastify from 'fastify';
import cors from '@fastify/cors';
import { PrismaClient } from '@prisma/client';
import { env } from './env';

const prisma = new PrismaClient();
const app = fastify({ logger: true });

app.register(cors, { origin: env.corsOrigin });

app.get('/health', async () => ({ status: 'ok' }));

app.get('/workspaces', async () => {
  return prisma.workspace.findMany({
    orderBy: { createdAt: 'desc' },
    select: { id: true, name: true, createdAt: true, updatedAt: true },
  });
});

app.get('/users/:id/workspaces', async (request, reply) => {
  const { id } = request.params as { id: string };
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) {
    reply.code(404);
    return { error: 'User not found' };
  }
  return prisma.workspace.findMany({
    where: { ownerId: id },
    orderBy: { createdAt: 'desc' },
    select: { id: true, name: true, createdAt: true, updatedAt: true },
  });
});

app.post('/users', async (request, reply) => {
  const body = (request.body as { name?: string }) ?? {};
  const name = body.name?.trim() || 'User';
  const user = await prisma.user.create({
    data: { name },
    select: { id: true, name: true, createdAt: true },
  });
  reply.code(201);
  return user;
});

app.get('/users/:id', async (request, reply) => {
  const { id } = request.params as { id: string };
  const user = await prisma.user.findUnique({
    where: { id },
    select: { id: true, name: true, createdAt: true },
  });
  if (!user) {
    reply.code(404);
    return { error: 'User not found' };
  }
  return user;
});

app.post('/users/:id/workspaces', async (request, reply) => {
  const { id } = request.params as { id: string };
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) {
    reply.code(404);
    return { error: 'User not found' };
  }
  const body = (request.body as { name?: string }) ?? {};
  const name = body.name?.trim() || 'Untitled Workspace';

  const workspace = await prisma.workspace.create({
    data: { name, ownerId: id },
    select: { id: true, name: true, createdAt: true, updatedAt: true },
  });

  reply.code(201);
  return workspace;
});

app.get('/workspaces/:id', async (request, reply) => {
  const { id } = request.params as { id: string };
  const workspace = await prisma.workspace.findUnique({
    where: { id },
    include: { nodes: true, groups: true, links: true },
  });

  if (!workspace) {
    reply.code(404);
    return { error: 'Workspace not found' };
  }

  return workspace;
});

type IncomingNode = {
  id: string;
  type: string;
  label: string;
  x?: number;
  y?: number;
  groupId?: string | null;
  profile?: unknown;
};

type IncomingGroup = {
  id: string;
  type: string;
  title: string;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  profile?: unknown;
};

