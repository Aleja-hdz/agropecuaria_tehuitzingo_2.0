import {
  Body,
  Controller,
  Delete,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { UpdateProductImageDto } from './dto/update-product-image.dto';
import { UploadProductImageDto } from './dto/upload-product-image.dto';
import { MediaService } from './media.service';

@Controller('media')
export class MediaController {
  constructor(private readonly mediaService: MediaService) {}

  @Post('products/:productId/upload')
  @UseInterceptors(FileInterceptor('file'))
  uploadProductImage(
    @Param('productId', ParseUUIDPipe) productId: string,
    @UploadedFile() file: Express.Multer.File,
    @Body() dto: UploadProductImageDto,
  ) {
    return this.mediaService.uploadProductImage(productId, file, dto);
  }

  @Patch('products/:productId/images/:imageId')
  updateProductImage(
    @Param('productId', ParseUUIDPipe) productId: string,
    @Param('imageId', ParseUUIDPipe) imageId: string,
    @Body() dto: UpdateProductImageDto,
  ) {
    return this.mediaService.updateProductImage(productId, imageId, dto);
  }

  @Delete('products/:productId/images/:imageId')
  deleteProductImage(
    @Param('productId', ParseUUIDPipe) productId: string,
    @Param('imageId', ParseUUIDPipe) imageId: string,
  ) {
    return this.mediaService.deleteProductImage(productId, imageId);
  }

  @Post('migrate-legacy')
  migrateLegacyImages(
    @Query('limit', new ParseIntPipe({ optional: true })) limit?: number,
  ) {
    return this.mediaService.migrateLegacyImages(limit ?? 100);
  }
}