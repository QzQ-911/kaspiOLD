import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

@Injectable()
export class OnlyDownloadGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    return request.path === '/files/kaspi_catalog.xml'; // разрешаем только /files/kaspi_catalog.xml
  }
}
