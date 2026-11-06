import { SetMetadata } from "@nestjs/common";
import { Roles } from "../../generated/prisma/enums";

export const Role = (role: Roles) => SetMetadata("Role", role);