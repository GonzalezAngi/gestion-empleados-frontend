import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Empleado } from './empleado';

@Injectable({
  providedIn: 'root'
})
export class EmpleadoService {

  //Esta URL obtiene el listado de todos los empleados del backend
  private baseUrl = "http://localhost:8080/api/v1/empleados";

  constructor(private httpClient : HttpClient) { }

  //Este método sirve para obtener los empleados
  obtenerListaEmpleados():Observable<Empleado[] >{
    return this.httpClient.get<Empleado[]>(`${this.baseUrl}`);
  }

  //Este método sirve para registrar un empleado
  registrarEmpleado(empleado : Empleado): Observable<Object>{
    return this.httpClient.post(`${this.baseUrl}`, empleado);
  }

  //Este método sirve para obtener un empleado por id
  obtenerEmpleadoPorId(id : number): Observable<Empleado>{
    return this.httpClient.get<Empleado>(`${this.baseUrl}/${id}`);
  }

  //Este método sirve para actualizar un empleado
  actualizarEmpleado(id : number, empleado : Empleado): Observable<Object>{
    return this.httpClient.put(`${this.baseUrl}/${id}`, empleado);
  }

  //Este método sirve para eliminar un empleado
  eliminarEmpleado(id : number): Observable<Object>{
    return this.httpClient.delete(`${this.baseUrl}/${id}`);
  }
}

