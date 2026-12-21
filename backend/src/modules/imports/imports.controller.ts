import { Body, Controller, Post } from '@nestjs/common';
import { ImportCsvDto } from './dto/import-csv.dto';
import { ImportsService } from './imports.service';

@Controller('imports')
export class ImportsController {
  constructor(private readonly importsService: ImportsService) {}

  @Post('csv/preview')
  previewCsv(@Body() body: ImportCsvDto) {
    return this.importsService.previewCsv(body.csvContent);
  }

  @Post('csv/commit')
  commitCsv(@Body() body: ImportCsvDto) {
    return this.importsService.commitCsv(body.csvContent);
  }
}