import { Injectable, NestMiddleware } from "@nestjs/common";
import { Request, Response, NextFunction } from "express";
import * as moment from "moment-timezone";

@Injectable()
export class TimezoneMiddleware implements NestMiddleware {
  // Matches basic ISO 8601 without offset or Z
  // E.g., '2026-06-02', '2026-06-02T08:00', '2026-06-02T08:00:00', '2026-06-02T08:00:00.000'
  private readonly dateRegex =
    /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d{1,3})?)?)?$/;

  use(req: Request, res: Response, next: NextFunction) {
    const timezone = req.headers["time-zone"];
    if (timezone && typeof timezone === "string") {
      if (req.body) {
        req.body = this.transformIncomingDates(req.body, timezone);
      }
      if (req.query) {
        req.query = this.transformIncomingDates(req.query, timezone);
      }
    }
    next();
  }

  private transformIncomingDates(data: any, timezone: string): any {
    if (typeof data === "string" && this.dateRegex.test(data)) {
      // Parse string in the context of the user's timezone and output an ISO UTC string.
      const parsed = moment.tz(data, timezone);
      if (parsed.isValid()) {
        return parsed.toISOString();
      }
    }

    if (Array.isArray(data)) {
      return data.map((item) => this.transformIncomingDates(item, timezone));
    }

    if (data !== null && typeof data === "object") {
      const transformedObject: any = {};
      for (const key in data) {
        if (data.hasOwnProperty(key)) {
          transformedObject[key] = this.transformIncomingDates(
            data[key],
            timezone,
          );
        }
      }
      return transformedObject;
    }

    return data;
  }
}
