import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { ApiResponse, Clientes, ClienteSearchParams, CreateClienteDto, UpdateClienteDto } from '../../models/clientes';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class ClienteService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  getAll(page: number, pageSize: number, active: number): Observable<ApiResponse<Clientes[]>>{
    const queryParams = new URLSearchParams();
    if(active != 1){
      queryParams.append('active',"1");
    }
    queryParams.append('page', page.toString());
    queryParams.append('pageSize', pageSize.toString());
    return this.http.get<ApiResponse<Clientes[]>>(`${this.apiUrl}/Cliente?${queryParams.toString()}`);
  }

  search(params: ClienteSearchParams): Observable<ApiResponse<Clientes[]>> {
    const queryParams = new URLSearchParams();
    if (params.ruc) {
      queryParams.append('ruc', params.ruc);
    }
    if (params.razonSocial) {
      queryParams.append('razonSocial', params.razonSocial || '');
    }
    if (params.page || params.pageSize) {
      queryParams.append('page', (params.page || 1).toString());
      queryParams.append('pageSize', (params.pageSize || 10).toString());
    }
    return this.http.get<ApiResponse<Clientes[]>>(`${this.apiUrl}/Cliente/?${queryParams.toString()}`);
  }

  getById(id: number): Observable<ApiResponse<Clientes>> {
    return this.http.get<ApiResponse<Clientes>>(`${this.apiUrl}/Cliente/${id}`);
  }

  create(cliente: CreateClienteDto): Observable<ApiResponse<Clientes>> {
    return this.http.post<ApiResponse<Clientes>>(`${this.apiUrl}/Cliente`, cliente);
  }

  update(id: number, cliente: UpdateClienteDto): Observable<ApiResponse<Clientes>> {
    return this.http.put<ApiResponse<Clientes>>(`${this.apiUrl}/Cliente/${id}`, cliente);
  }

  delete(id: number): Observable<ApiResponse<null>> {
    return this.http.delete<ApiResponse<null>>(`${this.apiUrl}/Cliente/${id}`);
  }

  activate(id: number): Observable<ApiResponse<null>> {
    return this.http.patch<ApiResponse<null>>(`${this.apiUrl}/Cliente/${id}`, {});
  }

}
