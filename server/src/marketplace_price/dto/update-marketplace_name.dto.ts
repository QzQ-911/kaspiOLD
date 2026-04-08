import { Expose } from 'class-transformer';
import { IsNumber } from 'class-validator';

export class UpdateMarketplaceNameDto {
  @Expose()
  @IsNumber({}, {message: "Укажите цену числами"})
  name: string | null;

  @Expose()
  @IsNumber({}, { message: 'Укажите marketplaceId числами' })
  marketPlaceId: number | null;
}
