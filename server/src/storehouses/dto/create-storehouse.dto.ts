import { Expose } from 'class-transformer';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateStorehouseDto {
  @Expose()
  @IsNotEmpty({message: "Название склада не может быть пустым"})
  @IsString({message: "Название склада должно быть строкой"})
  name!: string;
}
