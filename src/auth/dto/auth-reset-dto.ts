import { IsString, MinLength, IsJWT } from 'class-validator';

export class AuthResetDto {
  @IsString()
  @MinLength(6)
  password: string;

  @IsJWT()
  token: string;
}
