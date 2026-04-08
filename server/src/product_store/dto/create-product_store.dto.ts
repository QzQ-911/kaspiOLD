import { Expose } from 'class-transformer';
import { IsBoolean, IsInt, IsNotEmpty, IsNumber, IsNumberString, IsOptional } from 'class-validator';

export class CreateProductStoreDto {
  @Expose()
  @IsNotEmpty({message: "Укажите продукт"})
  @IsNumber({}, {message: "Укажите ID продукта числами"})
  productId!: number;

  @Expose()
  @IsNotEmpty({message: "Укажите склад"})
  @IsNumber({}, {message: "Укажите ID склада числами"})
  storeId!: number;

  @Expose()
  @IsNotEmpty({ message: "Укажите цену продукта" })
  @IsInt({message: "Количество должно быть целым числом"})
  amount!: number;
}