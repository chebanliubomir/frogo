import { Request } from "express";
import { Users } from "../../generated/prisma/client";

export interface RequestUser extends Request {
  user: Users
}