import { getSecretValue } from '@common/utilities/helpers';
import { Injectable, OnModuleInit } from '@nestjs/common';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { SupabaseFileCategory } from '../../utilities/types/media.type';
import { FailedToUploadFileException } from '../../utilities/exceptions';

@Injectable()
export class SupabaseOperations implements OnModuleInit {
  private supabase: SupabaseClient;
  private BUCKET_NAME: string;

  async onModuleInit() {
    const domain = await getSecretValue('SUPABASE_DOMAIN');
    const secret_key = await getSecretValue('SUPABASE_SECRET_KEY');
    this.supabase = createClient(domain, secret_key);
    this.BUCKET_NAME = await getSecretValue('SUPABASE_STORAGE_BUCKET_NAME');
  }

  async standardUpload(
    file: Express.Multer.File,
    category: SupabaseFileCategory,
  ) {
    const fileExt = file.originalname.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
    const filePath = `${category}/${fileName}`;

    const { data, error } = await this.supabase.storage
      .from(this.BUCKET_NAME)
      .upload(filePath, file?.buffer, {
        contentType: file?.mimetype,
        upsert: false,
      });

    if (error) {
      return new FailedToUploadFileException<{
        cause?: unknown;
        message: string;
        name: string;
        stack?: string;
        status?: number;
      }>({
        message: 'Supabase failed to upload file',
        data: error,
      });
    }

    return { reference: data?.fullPath };
  }

  async getPublicUrl(file_path: string) {
    const { data } = this.supabase.storage
      .from(this.BUCKET_NAME)
      .getPublicUrl(file_path);

    return data?.publicUrl;
  }
}
