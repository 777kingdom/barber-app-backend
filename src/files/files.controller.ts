import {
    Controller,
    Get,
    HttpCode,
    HttpException,
    HttpStatus,
    Param,
    Post,
    Req,
    Res,
    UploadedFile,
    UseInterceptors,
} from '@nestjs/common';
import { FilesService } from './files.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { join } from 'path';
import { Response, Request } from 'express';
import { memoryStorage } from 'multer';

@Controller('/files')
export class FilesController {
    constructor(private readonly filesService: FilesService) {}

    @Post()
    @UseInterceptors(FileInterceptor('files', {
        storage: memoryStorage(),
    }))
    @HttpCode(HttpStatus.CREATED)
    async upload(@UploadedFile() file: Express.Multer.File, @Req() req: Request) {
        if(!file) {
            throw new HttpException('No file uploaded.', HttpStatus.INTERNAL_SERVER_ERROR);
        }
        const filePath = await this.filesService.saveFile(file);
        const protocol = req.protocol;
        const host = req.get('host');
        const fullPath = `${protocol}://${host}/uploads/${filePath}`;

        return {
            message: 'Arquivo carregado com sucesso!',
            path: fullPath,
        }
    }

    @Get('/:filename')
    async get(@Param('filename') filename: string, @Res() res: Response) {
        const filePath = join(process.cwd(), 'uploads', filename);
        res.sendFile(filePath);
    }
}