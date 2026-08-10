import {
  Body,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Query,
  Headers,
} from "@nestjs/common";
import { CrudService } from "../../app/services/personal_data";

export class CrudController<T> {
  constructor(protected readonly service: CrudService<T>) {}

  @Get()
  findAll(@Query() query: any) {
    const { personId, page, size, filter } = query;

    // Si hay parámetros de paginación o filtro, usar findAll con opciones
    if (page || size || filter) {
      return this.service.findAll({
        page: page ? Number(page) : undefined,
        size: size ? Number(size) : undefined,
        filter,
      });
    }

    // Si personId está presente y el servicio tiene el método findByPersonId, usarlo
    if (
      personId &&
      "findByPersonId" in this.service &&
      typeof (this.service as any).findByPersonId === "function"
    ) {
      return (this.service as any).findByPersonId(personId);
    }
    return this.service.findAll();
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.service.findById(id);
  }

  @Post()
  create(@Body() dto: T, @Headers("x-user-id") userId?: string) {
    return this.service.create(dto, userId);
  }

  @Patch(":id")
  update(
    @Param("id") id: string,
    @Body() dto: Partial<T>,
    @Headers("x-user-id") userId?: string,
  ) {
    return this.service.update(id, dto, userId);
  }

  @Put(":id")
  updatePut(
    @Param("id") id: string,
    @Body() dto: Partial<T>,
    @Headers("x-user-id") userId?: string,
  ) {
    return this.service.update(id, dto, userId);
  }

  @Delete(":id")
  delete(@Param("id") id: string, @Headers("x-user-id") userId?: string) {
    return this.service.delete(id, userId);
  }
}
