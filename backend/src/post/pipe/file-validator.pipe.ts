import { HttpStatus, ParseFilePipeBuilder } from "@nestjs/common"

export const getFileValidationPipe = (maxSize: number, fileType: RegExp) => {
    const builder = new ParseFilePipeBuilder()

    if(fileType) {
        builder.addFileTypeValidator({
            fileType: new RegExp(fileType)
        })
    }

    return builder.addMaxSizeValidator({
        maxSize
    }).build({errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY})

}