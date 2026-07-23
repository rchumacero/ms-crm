import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as moment from 'moment-timezone';

@Injectable()
export class TimezoneInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const timezone = request.headers['time-zone'];

    return next.handle().pipe(
      map((data) => {
        if (!timezone || typeof timezone !== 'string') {
          return data;
        }
        return this.transformDates(data, timezone);
      }),
    );
  }

  private transformDates(data: any, timezone: string): any {
    if (data instanceof Date) {
      // Format as ISO 8601 string with the correct offset
      return moment(data).tz(timezone).format();
    }

    if (Array.isArray(data)) {
      return data.map((item) => this.transformDates(item, timezone));
    }

    if (data !== null && typeof data === 'object') {
      const transformedObject: any = {};
      for (const key in data) {
        if (data.hasOwnProperty(key)) {
          transformedObject[key] = this.transformDates(data[key], timezone);
        }
      }
      return transformedObject;
    }

    return data;
  }
}
