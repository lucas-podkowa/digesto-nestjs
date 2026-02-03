import { Injectable, NestMiddleware, Logger } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class FileLoggerMiddleware implements NestMiddleware {
  private logger = new Logger('FileLogger');

  use(req: Request, res: Response, next: NextFunction) {
    if (req.headers['content-type']?.includes('multipart/form-data')) {
      this.logger.log(`Incoming file upload request on: ${req.originalUrl}`);
    }
    next();
  }
}
