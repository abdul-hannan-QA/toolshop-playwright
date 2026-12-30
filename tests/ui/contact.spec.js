import { test, expect } from '../../fixtures/test.js';
import { contactMessage } from '../../test-data/messages.js';

test('visitor can send a contact message', async ({ contactPage }) => {
  await contactPage.goto();
  await contactPage.sendMessage(contactMessage);

  await expect(contactPage.successMessage).toHaveText(
    'Thanks for your message! We will contact you shortly.',
  );
});

test('too short contact message shows an error', async ({ contactPage }) => {
  await contactPage.goto();
  await contactPage.sendMessage({ ...contactMessage, text: 'Too short' });

  await expect(contactPage.messageError).toHaveText('Message must be minimal 50 characters');
  await expect(contactPage.successMessage).toBeHidden();
});

test('no success message is shown when the server fails', async ({ page, contactPage }) => {
  // Mock: answer with an error instead of the server, so no message is stored.
  await page.route('**/messages', (route) => route.fulfill({ status: 500, json: {} }));
  const serverResponse = page.waitForResponse('**/messages');

  await contactPage.goto();
  await contactPage.sendMessage(contactMessage);

  // Without this wait the check below would pass before the answer arrives.
  await serverResponse;
  await expect(contactPage.successMessage).toBeHidden();
});
