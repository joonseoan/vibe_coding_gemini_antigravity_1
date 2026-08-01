import { describe, it, expect } from "vitest";
import { INITIAL_BOARD_DATA } from "../dummyData";
import { renameColumn, addCard, deleteCard, moveCard } from "../kanbanUtils";

describe("kanbanUtils", () => {
  it("should rename a column correctly", () => {
    const updated = renameColumn(INITIAL_BOARD_DATA, "col-backlog", "New Backlog");
    const targetCol = updated.columns.find((c) => c.id === "col-backlog");
    expect(targetCol?.title).toBe("New Backlog");
  });

  it("should not rename column if title is empty or whitespace", () => {
    const updated = renameColumn(INITIAL_BOARD_DATA, "col-backlog", "   ");
    const targetCol = updated.columns.find((c) => c.id === "col-backlog");
    expect(targetCol?.title).toBe("Backlog");
  });

  it("should add a new card to a specified column", () => {
    const updated = addCard(
      INITIAL_BOARD_DATA,
      "col-todo",
      "New Feature Task",
      "Task details description"
    );
    const todoCol = updated.columns.find((c) => c.id === "col-todo");
    expect(todoCol?.cards.length).toBe(3);
    const newCard = todoCol?.cards[todoCol.cards.length - 1];
    expect(newCard?.title).toBe("New Feature Task");
    expect(newCard?.details).toBe("Task details description");
  });

  it("should delete a card by id", () => {
    const updated = deleteCard(INITIAL_BOARD_DATA, "card-1");
    const backlogCol = updated.columns.find((c) => c.id === "col-backlog");
    expect(backlogCol?.cards.some((c) => c.id === "card-1")).toBe(false);
  });

  it("should move a card within the same column", () => {
    const updated = moveCard(INITIAL_BOARD_DATA, "col-backlog", "col-backlog", 0, 1);
    const backlogCards = updated.columns.find((c) => c.id === "col-backlog")?.cards;
    expect(backlogCards?.[0].id).toBe("card-2");
    expect(backlogCards?.[1].id).toBe("card-1");
  });

  it("should move a card across different columns", () => {
    const updated = moveCard(INITIAL_BOARD_DATA, "col-backlog", "col-done", 0, 0);
    const backlogCards = updated.columns.find((c) => c.id === "col-backlog")?.cards;
    const doneCards = updated.columns.find((c) => c.id === "col-done")?.cards;

    expect(backlogCards?.some((c) => c.id === "card-1")).toBe(false);
    expect(doneCards?.[0].id).toBe("card-1");
  });
});
