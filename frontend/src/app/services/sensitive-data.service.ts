import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SensitiveData, SensitiveDataRequest } from '../models/sensitive-data.model';

@Injectable({
  providedIn: 'root'
})
export class SensitiveDataService {
  private baseUrl = 'http://localhost:8080/api/sensitive-data';

  constructor(private http: HttpClient) { }

  getAllSensitiveData(): Observable<SensitiveData[]> {
    return this.http.get<SensitiveData[]>(this.baseUrl);
  }

  getSensitiveDataById(id: number): Observable<SensitiveData> {
    return this.http.get<SensitiveData>(`${this.baseUrl}/${id}`);
  }

  createSensitiveData(data: SensitiveDataRequest): Observable<SensitiveData> {
    return this.http.post<SensitiveData>(this.baseUrl, data);
  }

  updateSensitiveData(id: number, data: SensitiveDataRequest): Observable<SensitiveData> {
    return this.http.put<SensitiveData>(`${this.baseUrl}/${id}`, data);
  }

  deleteSensitiveData(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  getSensitiveDataByCategory(category: string): Observable<SensitiveData[]> {
    return this.http.get<SensitiveData[]>(`${this.baseUrl}/category/${category}`);
  }

  searchSensitiveData(keyword: string): Observable<SensitiveData[]> {
    const params = new HttpParams().set('keyword', keyword);
    return this.http.get<SensitiveData[]>(`${this.baseUrl}/search`, { params });
  }

  getAllCategories(): Observable<string[]> {
    return this.http.get<string[]>(`${this.baseUrl}/categories`);
  }

  getCountByCategory(category: string): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/category/${category}/count`);
  }
}