import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { SupabaseOperations } from '../operations';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FileEntity } from '../entities';
import { FailedToUploadFileException } from '../../utilities/exceptions';
import { AlFurqanLogger } from '@common/classes';
import { MediaLogEvents } from '../../utilities/constants';

@Injectable()
export class MediaFeature {
  private readonly logger = new AlFurqanLogger(this.constructor.name);

  constructor(
    @InjectRepository(FileEntity)
    private readonly file_repository: Repository<FileEntity>,

    private readonly supabase_operations: SupabaseOperations,
  ) {}

  async uploadFile(file: Express.Multer.File) {
    const res = await this.supabase_operations.standardUpload(
      file,
      'profile_pictures',
    );

    // oxlint-disable-next-line no-unused-vars
    const { buffer, ...other_data } = file;
    if (res instanceof FailedToUploadFileException) {
      this.logger.error(
        MediaLogEvents.FAILED_TO_UPLOAD_FILE,
        res?.message,
        { file: other_data, error: res?.data },
        ['supabase', 'standardUpload'],
      );

      throw new ServiceUnavailableException(`Failed to upload file`);
    } else {
      const file = await this.file_repository.save({
        reference: res?.reference,
        storage_service: 'supabase',
      });
      this.logger.debug(
        MediaLogEvents.FILE_UPLOADED_SUCCESSFULLY,
        'Completed file upload',
        { file: other_data },
        ['supabase', 'standardUpload'],
      );
      return file;
    }
  }
}
