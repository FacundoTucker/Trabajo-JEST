import { Test, TestingModule } from '@nestjs/testing';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotebooksController } from './notebooks.controller';
import { NotebooksModule } from './notebooks.module';
import { Notebook } from './entities/notebook.entity';
import { DataSource } from 'typeorm';

describe('Integración NotebooksController ↔ NotebooksService', () => {
  let controller: NotebooksController;
  let dataSource: DataSource;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        TypeOrmModule.forRoot({
          type: 'sqlite',                                         // simula una base de datos
          database: ':memory:',
          entities: [Notebook],
          synchronize: true,
        }),
        NotebooksModule,
      ],
    }).compile();

    controller = module.get<NotebooksController>(NotebooksController);
    dataSource = module.get<DataSource>(DataSource);
  },

  afterAll(async () => {
    if (dataSource.isInitialized) {
      await dataSource.destroy();          //cierra la conexxion con la base
    }
  }));

  it('controller debe estar definido', () => {
    expect(controller).toBeDefined();
  });

  it("deberia devolver un array vacio al inicio", async () => {
    const result = await controller.findAll();
    expect(result).toEqual([]);
  });

  it("deberia crear un notebook y devolverlo en findAll", async () => {
    const dto = { title: "Lenovo", content: "No prende" };
    await controller.create(dto);

    const result = await controller.findAll();
    expect(result.length).toBe(1);
    expect(result[0]).toMatchObject(dto);
  });
});
