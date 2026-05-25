import { ApiHeader } from '@nestjs/swagger';

export const API_USER_ID_HEADER: MethodDecorator = ApiHeader({
  name: 'x-user-id',
  required: false,
  description: 'Usuario que realiza la operación (auditoría)',
});
