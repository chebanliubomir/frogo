import {
  ArgumentMetadata,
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

    // writen to size validator pipe

  }
}
