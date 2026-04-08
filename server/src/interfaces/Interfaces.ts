export interface IXml {
  Остатки: {
    Товар: IProduct[];
  };
}

export interface IProduct {
  Код: string;
  Номенклатура: string;
  Артикул: string;
  Группа: string;
  Склад: string;
  Остаток: string;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface User {
  id: number;
  email: string;
  password: string;
}
