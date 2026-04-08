import { Expose } from 'class-transformer';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateMarketplaceDto {
  @Expose()
  @IsNotEmpty({message: "Название маркетплейса не может быть пустым"})
  @IsString({message: "Название маркетплейса должно быть строкой"})
  name!: string;
}
