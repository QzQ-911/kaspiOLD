import { Expose } from 'class-transformer';
import { IsNumber } from 'class-validator';

export class UpdateMarketplacePriceDto {
  @Expose()
  @IsNumber({}, {message: "Укажите цену числами"})
  price: number | null;

  @Expose()
  @IsNumber({}, { message: 'Укажите marketplaceId числами' })
  marketPlaceId: number | null;
}
