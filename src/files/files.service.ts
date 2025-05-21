import { Injectable } from '@nestjs/common';
import * as path from 'node:path';
import * as fs from 'node:fs';
import { v7 as uuidv7 } from 'uuid';

@Injectable()
export class FilesService {
    private readonly uploadDir = path.join(process.cwd(), 'uploads');

    constructor() {
        if(!fs.existsSync(this.uploadDir)) {
            fs.mkdirSync(this.uploadDir, { recursive: true });
        }
    }

    async saveFile(file: Express.Multer.File): Promise<string> {
        const fileExtension = path.extname(file.originalname);
        const newFilename = `${uuidv7()}${fileExtension}`;
        const filePath = path.join(this.uploadDir, newFilename);
        await fs.promises.writeFile(filePath, file.buffer);
        return newFilename;
    }
}