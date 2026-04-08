import { PartialType } from '@nestjs/mapped-types';
import { CreateStorehouseDto } from './create-storehouse.dto';

export class UpdateStorehouseDto extends PartialType(CreateStorehouseDto) {}
