import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Lugar } from './lugar';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LugarService {

  constructor(private httpClient: HttpClient) { }

  salva(lugar: Lugar): Observable<Lugar>{
    return this.httpClient.post<Lugar>("http://localhost:3000/lugares",lugar)
  }

  obterTodos(): Observable<Lugar[]>{
    return this.httpClient.get<Lugar[]>("http://localhost:3000/lugares");

  }
}
