export interface CardItem {
  id: string;
  title: string;
  details: string;
  createdAt: string;
}

export interface ColumnData {
  id: string;
  title: string;
  cards: CardItem[];
}

export interface BoardData {
  id: string;
  title: string;
  columns: ColumnData[];
}
