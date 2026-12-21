import { Injectable, Logger } from '@nestjs/common';
import { CreateContactDto } from './dto/create-contact.dto';

@Injectable()
export class ContactService {
  private readonly logger = new Logger(ContactService.name);

  create(dto: CreateContactDto) {
    this.logger.log(
      `Nuevo mensaje de contacto de ${dto.name} (${dto.phone || dto.email || 'sin medio'}) - Asunto: ${dto.subject}`,
    );

    return {
      ok: true,
      message: 'Mensaje recibido correctamente. Te responderemos pronto.',
      receivedAt: new Date().toISOString(),
    };
  }
}