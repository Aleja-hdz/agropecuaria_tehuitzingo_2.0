import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { timingSafeEqual } from 'crypto';
import type { Request } from 'express';

@Injectable()
export class AdminApiKeyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const expectedKey = process.env.ADMIN_API_KEY;
    if (!expectedKey) {
      throw new UnauthorizedException('ADMIN_API_KEY no configurada');
    }

    const request = context.switchToHttp().getRequest<Request>();
    const headerValue = request.headers['x-admin-api-key'];
    const providedKey = Array.isArray(headerValue) ? headerValue[0] : headerValue;

    if (!providedKey) {
      throw new UnauthorizedException('Falta header x-admin-api-key');
    }

    const expectedBuf = Buffer.from(expectedKey, 'utf8');
    const providedBuf = Buffer.from(providedKey, 'utf8');

    if (
      expectedBuf.length !== providedBuf.length ||
      !timingSafeEqual(expectedBuf, providedBuf)
    ) {
      throw new UnauthorizedException('API key inválida');
    }

    return true;
  }
}