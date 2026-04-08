import { Expose } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsNumberString,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateProductDto {
  @Expose()
  @IsNotEmpty({ message: 'Артикул продукта не может быть пустым' })
  @IsString({ message: 'Артикул продукта должен быть строкой' })
  articule!: string;

  @Expose()
  @IsNotEmpty({ message: 'Наименование продукта не может быть пустым' })
  @IsString({ message: 'Наименование продукта должно быть строкой' })
  naming!: string;

  @Expose()
  @IsNotEmpty({ message: 'Укажите группу' })
  @IsInt({ message: 'Укажите группу в верном формате' })
  itemGroupId!: number;

  @Expose()
  @IsOptional()
  @IsString({ message: 'Артикул на каспи должен быть строкой' })
  kaspiArticule?: string;

  @Expose()
  @IsOptional()
  @IsString({ message: 'Артикул на халык должен быть строкой' })
  halykArticule?: string;
}
