import { ItemGroup } from 'src/item_groups/entities/item_group.entity';
import { MarketplacePrice } from 'src/marketplace_price/entities/marketplace_price.entity';
import { ProductStore } from 'src/product_store/entities/product_store.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number;


  @Column({default: null})
  externalId: string;

  @Column()
  articule!: string;

  @Column()
  naming!: string;

  @OneToMany(() => MarketplacePrice, (mp) => mp.product, { cascade: true })
  marketplacePrices: MarketplacePrice[];

  @OneToMany(() => ProductStore, (ps) => ps.product, { cascade: true })
  productStore: ProductStore[];

  @Column()
  itemGroupId: number;

  @ManyToOne(() => ItemGroup, (itemGroup) => itemGroup.name, { eager: false })
  @JoinColumn({ name: 'itemGroupId' }) // создаст колонку itemGroupId
  itemGroup: ItemGroup;

  @Column({ unique: true, nullable: true })
  kaspiArticule: string;

  @Column({ unique: true, nullable: true })
  halykArticule: string;
}
