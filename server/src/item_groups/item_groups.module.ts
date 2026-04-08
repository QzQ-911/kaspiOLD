import { Module } from '@nestjs/common';
import { ItemGroupsService } from './item_groups.service';
import { ItemGroupsController } from './item_groups.controller';
import { ItemGroup } from './entities/item_group.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([ItemGroup])],
  controllers: [ItemGroupsController],
  providers: [ItemGroupsService],
})
export class ItemGroupsModule {}
