import { MarketplacePrice } from 'src/marketplace_price/entities/marketplace_price.entity';
import { ProductStore } from 'src/product_store/entities/product_store.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Storehouse {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string; // 'Kaspi', 'Halyk'

  @OneToMany(() => ProductStore, (ps) => ps.storehouse)
  productStore: ProductStore[];
}
