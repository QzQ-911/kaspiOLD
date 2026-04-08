import { Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { XmlImportService } from './utils/xml-import.service';
import { XmlExportService } from './utils/xml-export.service';
import { GetPricesService } from './utils/get-prices.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly xmlImportService: XmlImportService,
    private readonly xmlExportService: XmlExportService,
    private readonly getPricesService: GetPricesService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  @Get('refresh')
  async getData() {
    const importData =
      await this.xmlImportService.parseXmlFile('./Остатки.xml');
    const exportData = await this.xmlExportService.exportToXml();
    return {
      message: `
      Import message: ${importData},
      Export message: ${exportData}
      `,
    };
  }

  @Get('get-xlsx-rows')
  async getXlsxRows() {
    const rows = await this.getPricesService.readXLSX();
    return {
      message: `result of parsing xlsx file: ${rows}`,
    };
  }
}
