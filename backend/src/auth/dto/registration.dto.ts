import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString, IsNotEmpty, MinLength } from "class-validator";

export class RegistrationDto {

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ default: 'Ivan' })
  readonly name: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ default: 'Ivanov' })
  readonly surname: string;

  @IsEmail()
  @IsNotEmpty()
  @ApiProperty({ default: 'qwqzx1485@gmail.com' })
  readonly email: string;

  @IsString()
  @MinLength(8)
  @ApiProperty({ default: 'Qwerty11!' })
  readonly password: string;
}
