import { Controller, Get, Res } from '@nestjs/common';
import type { Response } from 'express';
import { join } from 'path';

@Controller('files')
export class FileController {
  @Get('kaspi_catalog.xml')
  getFile(@Res() res: Response) {
    const filePath = join(process.cwd(), 'public', 'kaspi_catalog.xml');
    return res.sendFile(filePath);
  }

  @Get('price')
  getPrice(@Res() res: Response) {
    const filePath = join(
      process.cwd(),
      'public',
      'Прайс Rival Auto 06.09.2025.xlsx',
    );
    return res.download(filePath);
  }
}
