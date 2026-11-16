import {
  Controller,
  FileTypeValidator,
  MaxFileSizeValidator,
  ParseFilePipe,
  Post,
  ServiceUnavailableException,
  UploadedFile,
  UseInterceptors,
  Version,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { MediaFeature } from '../features';

@Controller('media')
export class MediaController {
  constructor(private readonly media_feature: MediaFeature) {}

  @Version('0.1')
  @Post('upload-picture')
  @UseInterceptors(FileInterceptor('file'))
  async uploadPicture(
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 5_242_880 }),
          new FileTypeValidator({
            fileType: /^image\/(jpeg|png?)$/,
          }),
        ],
      }),
    )
    file: Express.Multer.File,
  ) {
    const data = await this.media_feature.uploadFile(file);
    if (!data) throw new ServiceUnavailableException();
    return { data: data };
  }
}
