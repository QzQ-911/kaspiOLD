import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { XmlImportService } from './xml-import.service';
import { XmlExportService } from './xml-export.service';
import { GetPricesService } from './get-prices.service';

@Injectable()
export class AutoRefreshService {
  private readonly logger = new Logger(AutoRefreshService.name);

  constructor(
    private readonly xmlImportService: XmlImportService,
    private readonly xmlExportService: XmlExportService,
  ) {}

  async onModuleInit() {
    this.logger.log('Первый запуск автообновления при старте приложения...');
    await this.handleCron();
  }

  // каждые 15 минут
  @Cron('0 */15 * * *')
  async handleCron() {
    this.logger.log('Запускаем автообновление данных...');
    const importData =
      await this.xmlImportService.parseXmlFile('./Остатки.xml');
    const exportData = await this.xmlExportService.exportToXml();
    this.logger.log(`Import: ${importData}, Export: ${exportData}`);
  }
}
