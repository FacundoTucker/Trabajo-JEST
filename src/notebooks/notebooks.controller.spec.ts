import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksController } from './notebooks.controller';
import { NotebooksService } from './notebooks.service';
import { Notebook } from './entities/notebook.entity';
import { HttpException, HttpStatus } from '@nestjs/common';


describe("testeos unitarios NotebooksController con Mock y SpyOn", () => {
  let controller: NotebooksController;
  let service: NotebooksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotebooksController],
      providers: [NotebooksService],
    })
    .overrideProvider(NotebooksService)
    .useValue({
      findAll: jest.fn(),          
      create: jest.fn()
    })
    .compile();

    controller = module.get<NotebooksController>(NotebooksController);
    service = module.get<NotebooksService>(NotebooksService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe("Testeos unitarios para metodo findAll()",()=>{
    it("deberia devolver un array de notebooks", async () => {
    const notebooks = [{ id: 1, title: "Lenovo", content: "No tiene sonido" }];
    jest.spyOn(service, "findAll").mockResolvedValue(notebooks);

    const result = await controller.findAll();

    expect(result).toBe(notebooks);
    })


    /*it("deberia devolver un array vacio si no hay notebooks", async () => {
    jest.spyOn(service, "findAll").mockResolvedValue([]);

    const result = await controller.findAll();        

    expect(result).toEqual([]);
    });*/


    it("deberia lanzar un HttpException si findAll falla", async () => {
    jest.spyOn(service, "findAll").mockRejectedValue(new Error("DB error"));

    try {
      await controller.findAll()
    } catch(error){
      expect(error).toStrictEqual(new HttpException(
        'Error retrieving notebooks',
        HttpStatus.INTERNAL_SERVER_ERROR))
    }
    });
  });

  describe("Testeos unitarios para el metodo create()",()=>{
    it("deberia crear un notebook correctamente", async () => {
    const dto = { title: "Lenovo", content: "No prende" };
    const notebookCreada: Notebook = {id: 1, title: "Lenovo", content: "No prende"}
    jest.spyOn(service, "create").mockResolvedValue(notebookCreada);

    const result = await controller.create(dto);

    expect(result).toEqual(notebookCreada);
    });


    it("deberia lanzar un HttpException si falla la creacion", async () => {
    const dto = { title: "Lenov", content: "No anda la f y t" };

    jest.spyOn(service, "create").mockRejectedValue(new Error("DB error"));

    try {
      await controller.create(dto)
    } catch(error){
      expect(error).toStrictEqual(new HttpException(
        'Error creating notebook',
        HttpStatus.BAD_REQUEST))
    };
    });
  })
});


