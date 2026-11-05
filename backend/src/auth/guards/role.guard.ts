import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { Roles } from "../../generated/prisma/enums";

@Injectable()
export class RoleGuard implements CanActivate {
  constructor(private reflector: Reflector) { }

  private matchRoles(role: Roles, UserRole: Roles): boolean {
    return role === UserRole;
  }

  canActivate(context: ExecutionContext): boolean {
    const role = this.reflector.get<Roles>("Role", context.getHandler());
    if (!role) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;
    return this.matchRoles(role, user.role);
  }
}
