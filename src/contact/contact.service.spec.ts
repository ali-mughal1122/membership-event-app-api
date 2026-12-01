import { InternalServerErrorException } from '@nestjs/common';
import { ContactService } from './contact.service';

describe('ContactService', () => {
  it('returns success when mail sends', async () => {
    const mail = { sendContactUsEmail: jest.fn().mockResolvedValue(true) };
    const service = new ContactService(mail as any);
    await expect(
      service.submit({ name: 'Jane', email: 'jane@example.com', message: 'Hello there!!' }),
    ).resolves.toEqual({ success: true, message: 'Your message has been sent.' });
  });

  it('throws when mail fails', async () => {
    const mail = { sendContactUsEmail: jest.fn().mockResolvedValue(false) };
    const service = new ContactService(mail as any);
    await expect(
      service.submit({ name: 'Jane', email: 'jane@example.com', message: 'Hello there!!' }),
    ).rejects.toBeInstanceOf(InternalServerErrorException);
  });
});
