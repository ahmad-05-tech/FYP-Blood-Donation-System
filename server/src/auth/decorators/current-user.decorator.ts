import { createParamDecorator, ExecutionContext } from '@nestjs/common';

type CurrentUserRequest = {
  user?: {
    sub?: string;
    _id?: string;
  };
};

export const CurrentUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<CurrentUserRequest>();
    return request.user?.sub || request.user?._id;
  },
);
