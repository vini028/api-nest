import { Injectable } from '@nestjs/common';
import { writeFile } from 'fs/promises';
import { Multer } from 'multer';
@Injectable()
export class FileService {
  async upload(file: Express.Multer.File, path: string) {
    return await writeFile(path, file.buffer);
  }
}
