import { rateLimit } from "express-rate-limit";
import ApiError from "../utils/ApiError";

const makeLimiter = (
  windowMs: number,
  limit: number,
  message: string,
  skipSuccessfulRequests = false,
) => {
  return rateLimit({
    windowMs,
    limit,
    standardHeaders: true,
    legacyHeaders: true,
    skipSuccessfulRequests,
    // send the error when limit is reached
    handler: (_req, _res, next) => next(new ApiError(429, message)),
  });
};

const MIN_IN_MS = 60 * 1000;

export const apiLimiter = makeLimiter(15 * MIN_IN_MS, 200, "Too many requests, try again later")
export const registerLimiter = makeLimiter(60 * MIN_IN_MS, 5, "Too many sign-ups from this network, try again in an hour")
export const loginLimiter = makeLimiter(10* MIN_IN_MS, 5, "Too many login attempts, try again in 10 minutes", true)
export const createLinkLimiter = makeLimiter(MIN_IN_MS, 10, "You're creating links too fast, slow down")
export const redirectLimiter = makeLimiter(MIN_IN_MS, 100, "Too many requests")