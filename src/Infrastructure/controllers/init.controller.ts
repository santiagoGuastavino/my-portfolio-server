import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Req,
  Request,
} from '@nestjs/common';
import { SkipThrottle } from '@nestjs/throttler';
import { ResponseDto } from 'src/Aplication/dtos';
import { InitUseCase } from 'src/Aplication/use-cases';

@Controller('init')
export class InitController {
  constructor(private readonly initUseCase: InitUseCase) {}

  @HttpCode(HttpStatus.OK)
  @SkipThrottle()
  @Get()
  init(@Req() request: Request): ResponseDto<object> {
    const clientIp = request['clientIp'];
    const userAgent = request['userAgent'];

    try {
      const response: ResponseDto<object> = this.initUseCase.init(clientIp, userAgent);

      return response;
    } catch (error) {
      throw error;
    }
  }
}
