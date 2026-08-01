import { BoardData, CardItem } from "@/types/kanban";

export function renameColumn(
  board: BoardData,
  columnId: string,
  newTitle: string
): BoardData {
  const trimmed = newTitle.trim();
  if (!trimmed) return board;

  return {
    ...board,
    columns: board.columns.map((col) =>
      col.id === columnId ? { ...col, title: trimmed } : col
    ),
  };
}

export function addCard(
  board: BoardData,
  columnId: string,
  title: string,
  details: string
): BoardData {
  const trimmedTitle = title.trim();
  if (!trimmedTitle) return board;

  const newCard: CardItem = {
    id: `card-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    title: trimmedTitle,
    details: details.trim(),
    createdAt: new Date().toISOString().split("T")[0],
  };

  return {
    ...board,
    columns: board.columns.map((col) =>
      col.id === columnId ? { ...col, cards: [...col.cards, newCard] } : col
    ),
  };
}

export function deleteCard(board: BoardData, cardId: string): BoardData {
  return {
    ...board,
    columns: board.columns.map((col) => ({
      ...col,
      cards: col.cards.filter((card) => card.id !== cardId),
    })),
  };
}

export function moveCard(
  board: BoardData,
  sourceColumnId: string,
  destColumnId: string,
  sourceIndex: number,
  destIndex: number
): BoardData {
  const sourceCol = board.columns.find((col) => col.id === sourceColumnId);
  const destCol = board.columns.find((col) => col.id === destColumnId);

  if (!sourceCol || !destCol) return board;

  const sourceCards = [...sourceCol.cards];
  const [movedCard] = sourceCards.splice(sourceIndex, 1);

  if (!movedCard) return board;

  if (sourceColumnId === destColumnId) {
    sourceCards.splice(destIndex, 0, movedCard);
    return {
      ...board,
      columns: board.columns.map((col) =>
        col.id === sourceColumnId ? { ...col, cards: sourceCards } : col
      ),
    };
  }

  const destCards = [...destCol.cards];
  destCards.splice(destIndex, 0, movedCard);

  return {
    ...board,
    columns: board.columns.map((col) => {
      if (col.id === sourceColumnId) {
        return { ...col, cards: sourceCards };
      }
      if (col.id === destColumnId) {
        return { ...col, cards: destCards };
      }
      return col;
    }),
  };
}
