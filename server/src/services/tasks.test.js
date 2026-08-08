import { describe, test, expect } from "@jest/globals";
import { tasksService } from "./tasks.js";

describe("tasks service", () => {
  test("findById returns task", () => {
    const task = tasksService.findById(1);

    expect(task).toBeDefined();
    expect(task.id).toBe(1);
  });

  test("create creates new task", () => {
    const task = tasksService.create({
      title: "Найти рецепт",
    });

    expect(task.title).toBe("Найти рецепт");
  });
});