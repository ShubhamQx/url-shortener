import { Request, Response, NextFunction } from "express";
import { CreateLinkInputType } from "../validations/link.validations";
import { nanoid } from "nanoid";
import { linkTable, NewLink } from "../db/schema/link.schema";
import { db } from "../db";
import { and, count, desc, eq } from "drizzle-orm";
import ApiError from "../utils/ApiError";
import ApiResponse from "../utils/ApiResponse";
import { linkFields } from "../utils/linkFields";
import { MAX_LINKS_PER_USER } from "../config/limits";

const generateUniqueCode = async () => {

  let code;
  let existingCode;

  do {
    code = nanoid(6) 
    existingCode = await db.select().from(linkTable).where(eq(linkTable.code, code))

  } while (existingCode.length > 0);

  return code;
}

const getAllLinks = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {

    const userId = (req as any).user.id
    
    const links = await db.select(linkFields).from(linkTable).where(eq(linkTable.userId, userId)).orderBy(desc(linkTable.createdAt))

    res
    .status(200)
    .json(new ApiResponse(200, "Links fetched successfully", links))

  } catch (err) {
    next(err)
  }
}

const getLink = async (
  req: Request<{ code: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = (req as any).user.id
    const { code } = req.params;

    const [result] = await db.select(linkFields).from(linkTable).where(and(eq(linkTable.code, code), eq(linkTable.userId, userId)))

    if(!result){
      throw new ApiError(404, 'Link not found or not authorized')
    }

    res
    .status(200)
    .json(new ApiResponse(200, 'Link found successfully', result))

  } catch (err) {
    next(err)
  }
};

const createShortenLink = async (
  req: Request<{}, {}, CreateLinkInputType>,
  res: Response,
  next: NextFunction,
) => {
    try {
      const userId = (req as any).user.id
      const { fullLink } = req.body

      // limit to links per user
      const [{ totalLinks }] = await db
      .select({totalLinks: count()})
      .from(linkTable)
      .where(eq(linkTable.userId, userId))

      if(totalLinks >= MAX_LINKS_PER_USER){
        throw new ApiError(403, `You can create up to ${MAX_LINKS_PER_USER} links`)
      }
      
      const shortCode = await generateUniqueCode()

      const newLink: NewLink = {
        code: shortCode,
        fullLink,
        userId
      }

      const [result] = await db
      .insert(linkTable)
      .values(newLink)
      .returning(linkFields);

      res
      .status(201)
      .json(new ApiResponse(201, 'Short link created successfully', result))

    } catch (err) {
      next(err)
    }
};


const deleteShortenLink = async (
  req: Request<{code: string}>,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = (req as any).user.id
    const { code } = req.params

    const [result] = await db.delete(linkTable).where(and(eq(linkTable.code, code), eq(linkTable.userId, userId))).returning()
    
    if(!result){
      throw new ApiError(404, 'Link not found or not authorized')
    }

    res
    .status(200)
    .json(new ApiResponse(200, "link deleted successfully", null))

  } catch (err) {
    next(err)
  }
}

export { getAllLinks, getLink, createShortenLink, deleteShortenLink }