interface IBaseResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
}

interface IPagination {
  page: number;
  pageSize: number;
  total: number;
}
