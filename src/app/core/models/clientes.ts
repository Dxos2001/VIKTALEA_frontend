export interface Clientes {
    id? : number
    ruc : string
    razonSocial : string 
    telefonoContacto?: string
    correoContacto? : string
    direccion? : string
    activate : number
    createdAt? : Date
    updatedAt? : Date
}

export interface ClienteSearchParams{
    ruc? : string
    razonSocial? : string
    active?: 0 | 1
    page? : number
    pageSize? : number
}

export interface CreateClienteDto{
    ruc : string
    razonSocial : string
    telefonoContacto: string
    correoContacto : string
    direccion : string
}

export interface UpdateClienteDto{
    ruc? : string
    razonSocial? : string
    telefonoContacto?: string
    correoContacto? : string
    direccion? : string
    activate? : number
}

export interface Pagination {
  page: number;
  pageSize: number;
  totalPages: number;
  totalRecords: number;
}
export interface ApiError {
  error: string;
  detail?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  traceId: string;
  data?: T;
  error?: ApiError;
  pagination?: Pagination;
}