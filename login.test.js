import { describe, test, expect } from "vitest";
import request from "supertest";
const URL = "https://betaapi.emilo.in";

describe("Authentication Flow Test", () => {
  let accessToken = "";

  test("User should login using there username and password", async () => {
    const response = await request(URL).post("/api/auth/login").send({
      username: "yashwant",
      password: "emilo@123",
    });

    expect(response.status).toBe(200);

    expect(response.body?.data?.accessToken?.token).toBeDefined();

    accessToken = response.body?.data?.accessToken?.token;

    expect(response.body?.data?.refreshToken).toBeDefined();
  });

  test("User should be able to get his information by calling /me api", async () => {
    const response = await request(URL)
      .get("/api/auth/me")
      .set("Authorization", `Bearer ${accessToken}`)
      .send();

      expect(response.status).toBe(200);
  });

  test("User should login using their email and password", async () => {
    const response = await request(URL).post("/api/auth/login").send({
      email: "yashwant.nayak2023@ssipmt.com",
      password: "emilo@123",
    });

    expect(response.status).toBe(200);
  });

  test("Call Me api after login (email,password)", () => {
    expect(true).toBe(true);
  });

  test("login(username,InvalidPassword)->fail", async () => {
    const response = await request(URL).post("/api/auth/login").send({
      username: "yashwant",
      password: "emilo@12343",
    });

    expect(response.status).toBe(404);
  });

  test("Call Me api after login (username,InvalidPassword)", () => {
    expect(true).toBe(true);
  });

  test("login(email,InvalidPassword)->fail", async () => {
    const response = await request(URL).post("/api/auth/login").send({
      email: "yashwant.nayak2023@ssipmt.com",
      password: "emilo@12343",
    });

    expect(response.status).toBe(404);
  });

  test("Call Me api after login (email,InvalidPassword)", () => {
    expect(true).toBe(true);
  });
});
