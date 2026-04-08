  import { Marketplace } from "src/marketplaces/entities/marketplace.entity";
  import { Product } from "src/products/entities/product.entity";
  import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique } from "typeorm";

  @Entity()
  @Unique(['product', 'marketplace'])
  export class MarketplacePrice {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    productId: number;

    @Column()
    marketPlaceId: number;

    @ManyToOne(() => Product, (product) => product.marketplacePrices)
    @JoinColumn({name: 'productId'})
    product: Product;


    @ManyToOne(() => Marketplace, { nullable: true })
    @JoinColumn({name: 'marketPlaceId'})
    marketplace: Marketplace;

    @Column({ nullable: true })
    name: string; 

    @Column()
    price: number;

    @Column({default: true})
    isVisible: boolean;

    @Column('varchar', {nullable: true, default: null})
    pageUrl: string | null;

    
  }
