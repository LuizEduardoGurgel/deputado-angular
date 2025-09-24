import { inject , Injectable } from '@angular/core';
import { Deputado } from './deputado';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})


export class DeputadoService {
  private http = inject(HttpClient);
  private APIURL = 'https://dadosabertos.camara.leg.br/api/v2';

  getDeputados(): Observable<any> {
    return this.http.get(
      `${this.APIURL}/deputados?ordem=ASC&ordenarPor=nome`)
  }

  getDespesasbyId(id: number){
    return this.http.get(`${this.APIURL}/deputados/${id}/despesas?ordem=ASC&ordenarPor=valorLiquido`)
  }
}
