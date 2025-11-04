
import request from 'supertest';
import app from '../../src/app';

describe('User Routes (integração)', () => {
  test('POST /users deve criar um usuário', async () => {
    const res = await request(app)
      .post('/users')
      .send({ nome: 'Maria', email: 'maria@example.com' });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
  });

  test('GET /users deve retornar lista de usuários', async () => {
    const res = await request(app).get('/users');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
