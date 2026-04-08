import { Expose, Type } from 'class-transformer';
import { IsBoolean, IsNotEmpty, IsNumber, IsNumberString, IsOptional, IsString } from 'class-validator';

export class CreateMarketplacePriceDto {
  @Expose()
  @IsNotEmpty({message: "Укажите продукт"})
  @IsNumber({}, {message: "Укажите ID продукта числами"})
  @Type(() => Number)
  productId!: number;

  @Expose()
  @IsNotEmpty({message: "Укажите маркетплейс"})
  @IsNumber({}, {message: "Укажите ID маркетплейса числами"})
  @Type(() => Number)
  marketPlaceId!: number;

  @Expose()
  @IsNotEmpty({ message: "Укажите цену продукта" })
  @IsNumber({}, { message: "Укажите цену числами" })
  @Type(() => Number)
  price!: number;

  @Expose()
  @IsOptional()
  @IsBoolean({message: "Видимость на маркетплейсе должно быть буллевым значением(1, true / 0, false)"}) 
  isVisible?: boolean;

  @Expose()
  @IsOptional()
  @IsString({message: "Ссылка на маркетплейс должна быть строкой"}) 
  pageUrl?: string;
}