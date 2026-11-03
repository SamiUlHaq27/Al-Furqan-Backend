import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { SupabaseOperations } from '../operations';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FileEntity } from '../entities';
import { FailedToUploadFileException } from '../../utilities/exceptions';
import { AlFurqanLogger } from '@common/classes';
import { MEDIA_LOG_EVENTS } from '../../utilities/constants';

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
        MEDIA_LOG_EVENTS.FAILED_TO_UPLOAD_FILE,
        res?.message,
        { file: other_data, error: res?.data },
        ['supabase', 'standardUpload'],
      );

      return false;
    } else {
      const file = await this.file_repository.save({
        reference: res?.reference,
        storage_service: 'supabase',
      });
      this.logger.debug(
        MEDIA_LOG_EVENTS.FILE_UPLOADED_SUCCESSFULLY,
        'Completed file upload',
        { file: other_data },
        ['supabase', 'standardUpload'],
      );
      return file;
    }
  }
}
