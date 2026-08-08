import { describe, test, expect } from "@jest/globals";
import { usersService } from "./users.js";

describe("users service", () => {
  test("findById returns user", () => {
    const user = usersService.findById(1);

    expect(user).toBeDefined();
    expect(user.id).toBe(1);
  });

  test("create creates new user", () => {
    const user = usersService.create({
      name: "Наталия",
      email: "Nata@gmail.com",
    });

    expect(user.name).toBe("Наталия");
  });
});