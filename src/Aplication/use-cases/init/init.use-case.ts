import { HttpStatus, Injectable } from '@nestjs/common';
import { ResponseDto, ResponseMessage } from 'src/Aplication/dtos';
import { InteractionService } from 'src/Domain/services';

@Injectable()
export class InitUseCase {
  constructor(private readonly interactionService: InteractionService) {}

  public init(clientIp: string, userAgent: string): ResponseDto<object> {
    try {
      const response = new ResponseDto<object>(HttpStatus.OK, ResponseMessage.OK);
  
      this.interactionService.createOrUpdate(clientIp, userAgent);
  
      return response;
    } catch (error) {
      throw error;
    }
  }
}
