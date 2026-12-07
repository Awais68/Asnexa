import { Request, Response, NextFunction, RequestHandler } from "express";

/**
 * Express 4 does not catch rejected promises: an async handler that throws
 * leaves the request hanging and logs an unhandled rejection. This forwards
 * the rejection to errorHandler instead.
 */
export function asyncHandler<Req extends Request = Request>(
  fn: (req: Req, res: Response, next: NextFunction) => unknown
): RequestHandler {
  return (req, res, next) => {
    Promise.resolve()
      .then(() => fn(req as Req, res, next))
      .catch(next);
  };
}
