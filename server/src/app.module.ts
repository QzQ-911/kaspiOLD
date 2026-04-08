import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './products/entities/product.entity';
import { ItemGroup } from './item_groups/entities/item_group.entity';
import { Storehouse } from './storehouses/entities/storehouse.entity';
import { ProductsModule } from './products/products.module';
import { ItemGroupsModule } from './item_groups/item_groups.module';
import { StorehousesModule } from './storehouses/storehouses.module';
import { MarketplacesModule } from './marketplaces/marketplaces.module';
import { MarketplacePriceModule } from './marketplace_price/marketplace_price.module';
import { ProductStoreModule } from './product_store/product_store.module';
import { Marketplace } from './marketplaces/entities/marketplace.entity';
import { MarketplacePrice } from './marketplace_price/entities/marketplace_price.entity';
import { ProductStore } from './product_store/entities/product_store.entity';
import { XmlImportService } from './utils/xml-import.service';
import { XmlExportService } from './utils/xml-export.service';
import { GetPricesService } from './utils/get-prices.service';
import { FileController } from './utils/file.controller';
import { ScheduleModule } from '@nestjs/schedule';
import { AutoRefreshService } from './utils/autorefresh.service';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { User } from './user/entities/user.entity';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT as string),
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      entities: [
        Product,
        ItemGroup,
        Storehouse,
        Marketplace,
        MarketplacePrice,
        ProductStore,
        User,
      ],
      synchronize: true,
    }),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public'),
      serveRoot: '/files',
    }),
    TypeOrmModule.forFeature([
      Storehouse,
      ItemGroup,
      Product,
      ProductStore,
      MarketplacePrice,
    ]),
    ProductsModule,
    ItemGroupsModule,
    StorehousesModule,
    MarketplacesModule,
    MarketplacePriceModule,
    ProductStoreModule,
    UserModule,
    AuthModule,
  ],
  controllers: [AppController, FileController],
  providers: [
    AppService,
    XmlImportService,
    XmlExportService,
    GetPricesService,
    AutoRefreshService,
  ],
})
export class AppModule {}
