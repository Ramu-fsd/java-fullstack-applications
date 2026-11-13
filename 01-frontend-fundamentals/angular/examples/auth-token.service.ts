import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthTokenService {
  // Integrate an OIDC SDK or backend-managed session here.
  // This placeholder intentionally returns no token.
  async getAccessToken(): Promise<string | null> {
    return null;
  }
}
