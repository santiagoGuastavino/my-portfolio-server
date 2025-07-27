import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class GetRequestDataMiddleware implements NestMiddleware {
  use(request: Request, response: Response, next: NextFunction): void {
    const { ip, headers } = request;

    request['clientIp'] = ip;
    request['userAgent'] = headers['user-agent'];

    next();
  }
}
