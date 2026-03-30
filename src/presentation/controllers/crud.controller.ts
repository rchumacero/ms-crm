import { Body, Delete, Get, Param, Patch, Post, Put, Query } from '@nestjs/common';
import { CrudService } from '../../app/services/personal_data';

export class CrudController<T> {
  constructor(protected readonly service: CrudService<T>) {}

  @Get()
  findAll(@Query('personId') personId?: string) {
    // Si personId está presente y el servicio tiene el método findByPersonId, usarlo
    if (personId && 'findByPersonId' in this.service && typeof (this.service as any).findByPersonId === 'function') {
      return (this.service as any).findByPersonId(Number(personId));
    }
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findById(Number(id));
  }

  @Post()
  create(@Body() dto: T) {
    return this.service.create(dto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: Partial<T>) {
    return this.service.update(Number(id), dto);
  }

  @Put(':id')
  updatePut(@Param('id') id: string, @Body() dto: Partial<T>) {
    return this.service.update(Number(id), dto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.service.delete(Number(id));
  }
}







