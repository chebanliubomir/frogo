import {
  BadRequestException,
  Injectable,
  PipeTransform,
} from "@nestjs/common";
import { RequestFiles } from "../interfaces/request-files";

@Injectable()
export class FileSizeValidatorPipe implements PipeTransform {
  transform(files: RequestFiles) {
    if (!files.postImages || !files.presentation) {
      throw new BadRequestException({
        code: 400,
        message: "The files were not uploaded.",
      });
    }

    if (files.presentation[0].size > 1024 * 1024 * 1024) {
      throw new BadRequestException({
        code: 400,
        message: "The presentation file size exceeds the limit of 1GB.",
      });
    }

    const totalPostImageSize = files.postImages
      .map((file) => file.size)
      .reduce((acc, size) => acc + size, 0);

    if (totalPostImageSize > 1024 * 1024 * 1024) {
      throw new BadRequestException({
        code: 400,
        message: "The total size of the post images exceeds the limit of 1GB.",
      });
    }

    return files;
  }
}
