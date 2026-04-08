import { MarketplacePrice } from "src/marketplace_price/entities/marketplace_price.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Marketplace {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string; // 'Kaspi', 'Halyk'

  @OneToMany(() => MarketplacePrice, (mp) => mp.marketplace)
  marketplacePrices: MarketplacePrice[];
}