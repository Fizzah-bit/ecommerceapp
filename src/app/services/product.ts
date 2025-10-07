import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private jsonUrl = 'assets/data/products.json';

  constructor(private http: HttpClient) {}

  getProductById(id: number): Observable<any> {
    return this.http.get<any[]>(this.jsonUrl).pipe(
      map(products => products.find(p => p.id === id))
    );
  }
}
