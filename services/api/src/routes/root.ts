// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { FastifyInstance } from "fastify";

export async function rootRoute(app: FastifyInstance) {
  app.get("/", async () => {
    return { message: "Hello World" };
  });
}
