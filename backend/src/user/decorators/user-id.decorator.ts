import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import { RequestUser } from "../../auth/interfaces/request-user.interface";

export const UserId = createParamDecorator(
  (_: unknown, ctx: ExecutionContext) => {
    const request: RequestUser = ctx.switchToHttp().getRequest();

    return request.user?.id ?? null;
  },
);
