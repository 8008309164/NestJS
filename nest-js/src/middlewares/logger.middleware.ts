import {
  Injectable,
  NestMiddleware,
} from '@nestjs/common';

import {
  Request,
  Response,
  NextFunction,
} from 'express';

@Injectable()
export class LoggerMiddleware
  implements NestMiddleware {

  use(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
      const ip =
      req.headers['x-forwarded-for'] ||
      req.socket.remoteAddress ||
      req.ip;

    console.log('Method :', req.method);
    console.log('URL :', req.originalUrl);
    console.log('IP Address  :', ip);
    console.log('User Agent  :', req.headers['user-agent']);
    console.log('Time :', new Date());

    next();
  }
}