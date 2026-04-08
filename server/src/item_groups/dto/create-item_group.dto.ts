import { Expose } from 'class-transformer';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateItemGroupDto {
  @Expose()
  @IsNotEmpty({message: "Название группы не может быть пустым"})
  @IsString({message: "Название должно быть строкой"})
  name!: string;

}
