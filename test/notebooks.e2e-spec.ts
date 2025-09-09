import { Test, TestingModule } from '@nestjs/testing';
import { HttpException, INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../src/app.module';

describe("notebooks (e2e)", () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  //hace una carga real, eliminar en la db antes de testear
  it('/notebooks (POST) deberia crear con exito)', () => {
    const compuPrueba = { title: "Lenovo Ultra", content: "No prende pantalla" };
    return request(app.getHttpServer())
      .post('/notebooks')
      .send(compuPrueba)
      .expect(201)
  });

  it('/notebooks (GET) debe retornar una Lenovo Ultra que no prende pantalla)', () => {
    return request(app.getHttpServer())
      .get('/notebooks')
      .expect(200)
      .expect([{"id": 1, "title": "Lenovo Ultra", "content": "No prende pantalla"}]); //con dato precargado?
  });

  it('/notebookss (GET) debe retornar un not found', () => {
    return request(app.getHttpServer())
      .get('/notebookss')
      .expect(404)
  });

  it('/notebooks (POST) deberia devolver error 400 por datos incompletos)', () => {
    const compuPruebaIncompleta = { content: "sin audio de prueba" };
    return request(app.getHttpServer())
      .post('/notebooks')
      .send(compuPruebaIncompleta)
      //.expect(400)
      .then(res => {
      expect(res.body).toHaveProperty('statusCode', 400);
      expect(res.body).toHaveProperty('message');
      expect(res.body.message).toContain("Error creating notebook");
      })
  });

});