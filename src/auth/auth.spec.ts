import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../app.module';

describe('Authentication (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('GET /api/users (unauthenticated)', () => {
    it('should return 401 Unauthorized without token', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/users');

      // BUG: Currently returns 200, should return 401
      expect(response.status).toBe(401);
    });
  });

  describe('GET /api/users (with invalid token)', () => {
    it('should return 401 with invalid token format', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/users')
        .set('Authorization', 'Bearer invalid-token');

      // BUG: Currently returns 200, should return 401
      expect(response.status).toBe(401);
    });
  });

  describe('GET /api/users (with expired token)', () => {
    it('should return 401 with expired token', async () => {
      // Manually create an expired token
      const expiredToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjEsInN1YiI6IjEyMyIsImVtYWlsIjoidGVzdEBlbWFpbC5jb20ifQ.2u8B3X5K-9qJ7mN0sZ5aB4c6dE-fG_hI+jK_lM+nO';

      const response = await request(app.getHttpServer())
        .get('/api/users')
        .set('Authorization', `Bearer ${expiredToken}`);

      // BUG: Currently returns 200, should return 401
      expect(response.status).toBe(401);
    });
  });

  describe('POST /api/auth/login', () => {
    it('should return access token on valid login', async () => {
      // First create a user
      await request(app.getHttpServer())
        .post('/api/users')
        .send({
          email: 'test@example.com',
          password: 'Password123!',
          firstName: 'Test',
          lastName: 'User',
        });

      const response = await request(app.getHttpServer())
        .post('/api/auth/login')
        .send({
          email: 'test@example.com',
          password: 'Password123!',
        });

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('accessToken');
    });
  });
});
