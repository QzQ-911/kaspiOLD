import { Expose } from 'class-transformer';
import { IsString } from 'class-validator';

export class UpdateProductDto {
  @Expose()
  kaspiArticule?: string | null;

  @Expose()
  halykArticule?: string | null;
}
