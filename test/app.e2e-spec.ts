import { Test, TestingModule } from "@nestjs/testing";
import { INestApplication, ValidationPipe } from "@nestjs/common";
import request from "supertest";
import { App } from "supertest/types.js";
import { AppModule } from "./../src/app.module.js";

describe("Communities & App (e2e)", () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix("api");
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
    await app.init();
  });

  it("/api (GET)", () => {
    return request(app.getHttpServer())
      .get("/api")
      .expect(200)
      .expect("Hello World!");
  });

  it("/api/communities (POST, GET, search, 404)", async () => {
    const createRes = await request(app.getHttpServer())
      .post("/api/communities")
      .send({ name: "Tech Hub", description: "Developers group", type: "public" })
      .expect(201);

    expect(createRes.body.id).toBeDefined();
    expect(createRes.body.name).toBe("Tech Hub");

    await request(app.getHttpServer())
      .get("/api/communities")
      .expect(200)
      .expect((res) => {
        expect(Array.isArray(res.body)).toBe(true);
        expect(res.body.length).toBe(1);
      });

    await request(app.getHttpServer())
      .get("/api/communities?search=Tech")
      .expect(200)
      .expect((res) => {
        expect(res.body.length).toBe(1);
      });

    await request(app.getHttpServer())
      .get(`/api/communities/${createRes.body.id}`)
      .expect(200);

    await request(app.getHttpServer())
      .get("/api/communities/non-existent-id")
      .expect(404);
  });

  afterEach(async () => {
    await app.close();
  });
});
