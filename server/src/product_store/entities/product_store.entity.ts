import { Marketplace } from "src/marketplaces/entities/marketplace.entity";
import { Product } from "src/products/entities/product.entity";
import { Storehouse } from "src/storehouses/entities/storehouse.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique } from "typeorm";

@Entity()
@Unique(['product', 'storehouse'])
export class ProductStore {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  productId: number;

  @Column()
  storeId: number;

  @ManyToOne(() => Product, (product) => product.productStore)
  @JoinColumn({name: 'productId'})
  product: Product;

  @ManyToOne(() => Storehouse, (storehouse) => storehouse.productStore)
  @JoinColumn({name: 'storeId'})
  storehouse: Storehouse;

  @Column()
  amount: number;
}
