import {
  BadRequestException,
  Injectable,
  PipeTransform,
  UnsupportedMediaTypeException,
} from "@nestjs/common";
import { extname } from "node:path";

interface IFiles {
  presentation: Express.Multer.File[];
  postImages: Express.Multer.File[];
}

@Injectable()
export class FileFormatValidationPipe implements PipeTransform {
  transform(files: IFiles) {
    if (!files.postImages || !files.presentation) {
      throw new BadRequestException({
        code: 400,
        message: "The files were not uploaded.",
      });
    }

    const presentation = files.presentation[0];
    const REG_EXP_PRESENTATION_EXT =
      /\.(pptx?|ppsx?|potx?|pptm|ppsm|potm|odp|key)$/i;

    const REG_EXP_IMAGES_EXT = /^image\/(jpeg|png|webp|gif)$/;

    if (!REG_EXP_PRESENTATION_EXT.test(extname(presentation.filename))) {
      throw new UnsupportedMediaTypeException({
        code: 415,
        message: "Unsupported media type file (presentation).",
      });
    }

    const images = files.postImages;

    for (let i = 0; i < images.length; i++) {
      if (!REG_EXP_IMAGES_EXT.test(images[i].mimetype)) {
        throw new UnsupportedMediaTypeException({
          code: 415,
          message: "Unsupported media type file (post images).",
        });
      }
    }

    return files

  }
}
