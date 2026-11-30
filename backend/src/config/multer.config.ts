import { diskStorage } from "multer";
import { existsSync, mkdirSync } from "node:fs";
import { extname } from "node:path";
import { v4 as uuidv4 } from "uuid";

export const multerOptions = {
  storage: diskStorage({
    destination: (req, file, callback) => {
      const uploadDir = "./uploads";
      if (!existsSync(uploadDir)) {
        mkdirSync(uploadDir, { recursive: true });
      }
      callback(null, uploadDir);
    },
    filename: (req, file, callback) => {
      const name = file.originalname.split(".")[0];
      const extension = extname(file.originalname);
      callback(null, `${name}-${uuidv4()}${extension}`);
    },
  }),
};
