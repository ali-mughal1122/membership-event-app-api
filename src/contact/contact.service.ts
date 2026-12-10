import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { MailService } from '../mail/mail.service';
import { CreateContactDto } from './dto/create-contact.dto';

@Injectable()
export class ContactService {
  constructor(private readonly mailService: MailService) {}

  async submit(dto: CreateContactDto) {
    const sent = await this.mailService.sendContactUsEmail(
      dto.email.trim().toLowerCase(),
      dto.name.trim(),
      dto.message.trim(),
    );

    if (!sent) {
      throw new InternalServerErrorException(
        'Unable to send your message right now. Please try again later.',
      );
    }

    return { success: true, message: 'Your message has been sent.' };
  }
}
