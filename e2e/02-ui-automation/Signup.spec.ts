import { test, expect } from '@playwright/test';
import { SignupPage } from '../../pages/SignupPage';

test.describe("first test block ", ()=>{
    test('Empty form shows all five field errors', async ({ page }) => {
        const signup = new SignupPage(page);
        await signup.navigate();
        await signup.submitButton.click();
        await expect(signup.nameError).toBeVisible();
        await expect(signup.emailError).toBeVisible();
        await expect(signup.passwordError).toBeVisible();
        await expect(signup.confirmError).toBeVisible();
        await expect(signup.termsError).toBeVisible();

    });

    test("Mismatched passwords show an error",async({page})=>{
    const signup = new SignupPage(page);
    await signup.navigate();
    await signup.name.fill('Sneha');
    await signup.email.fill('sneha@gmail.com');
    await signup.password.fill('Test@1234');
    await signup.confirmPassword.fill('Test@123245');
    await signup.terms.check();
    await signup.submitButton.click();
    await expect(signup.confirmError).toBeVisible();

}); 
test("Valid details + terms show the success message",async({page})=>{
    const signup = new SignupPage(page);
    await signup.navigate();
    await signup.name.fill('Sneha');
    await signup.email.fill('sneha@gmail.com');
    await signup.password.fill('Test@1235');
    await signup.confirmPassword.fill('Test@1235');
    await signup.terms.check();
    await signup.submitButton.click();
    await expect(signup.successMessage).toBeVisible();

}); 
 })
