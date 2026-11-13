import {test,expect} from '@playwright/test';
test('creates a support request',async({page})=>{
 await page.goto('/');
 await page.getByLabel('Request subject').fill('Unable to access account');
 await page.getByRole('button',{name:'Create request'}).click();
 await expect(page.getByRole('status')).toHaveText('Request created successfully');
 await expect(page.getByRole('listitem')).toContainText('REQ-1: Unable to access account');
});
test('does not create a request with a short subject',async({page})=>{
 await page.goto('/');
 await page.getByLabel('Request subject').fill('abc');
 await page.getByRole('button',{name:'Create request'}).click();
 await expect(page.getByRole('status')).toHaveText('Subject must contain at least 4 characters');
 await expect(page.getByRole('listitem')).toHaveCount(0);
});
