import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

export interface Pharmacy {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  licenseNumber: string;
  status: 'active' | 'inactive' | 'pending';
  createdAt: string;
  updatedAt: string;
}

export interface CreatePharmacyRequest {
  name: string;
  address: string;
  phone: string;
  email: string;
  licenseNumber: string;
  status?: 'active' | 'inactive' | 'pending';
}

export interface UpdatePharmacyRequest {
  name?: string;
  address?: string;
  phone?: string;
  email?: string;
  licenseNumber?: string;
  status?: 'active' | 'inactive' | 'pending';
}

export interface PharmacyListResponse {
  success: boolean;
  data: {
    pharmacies: Pharmacy[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
      hasNext: boolean;
      hasPrev: boolean;
    };
  };
}

export interface PharmacyResponse {
  success: boolean;
  data: {
    pharmacy: Pharmacy;
  };
}

export interface PharmacyListParams {
  page?: number;
  limit?: number;
  status?: 'active' | 'inactive' | 'pending';
}

@Injectable({
  providedIn: 'root'
})
export class PharmacyService {
  private http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/pharmacy`;

  getPharmacies(params?: PharmacyListParams): Observable<PharmacyListResponse> {
    let httpParams = new HttpParams();
    
    if (params) {
      if (params.page) httpParams = httpParams.set('page', params.page.toString());
      if (params.limit) httpParams = httpParams.set('limit', params.limit.toString());
      if (params.status) httpParams = httpParams.set('status', params.status);
    }

    return this.http.get<PharmacyListResponse>(this.baseUrl, { params: httpParams });
  }

  getPharmacy(id: string): Observable<PharmacyResponse> {
    return this.http.get<PharmacyResponse>(`${this.baseUrl}/${id}`);
  }

  createPharmacy(pharmacy: CreatePharmacyRequest): Observable<PharmacyResponse> {
    return this.http.post<PharmacyResponse>(this.baseUrl, pharmacy);
  }

  updatePharmacy(id: string, pharmacy: UpdatePharmacyRequest): Observable<PharmacyResponse> {
    return this.http.put<PharmacyResponse>(`${this.baseUrl}/${id}`, pharmacy);
  }

  deletePharmacy(id: string): Observable<{ success: boolean; data: { message: string } }> {
    return this.http.delete<{ success: boolean; data: { message: string } }>(`${this.baseUrl}/${id}`);
  }
}