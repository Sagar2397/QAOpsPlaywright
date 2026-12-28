const {test, expect} = require('@playwright/test');

const BaseUri = 'https://eventhub.rahulshettyacademy.com'
const userName = 'sagar@email.com'
const password = 'Sagar@2301'
const eventName = 'BHANDARA'

test('Event Hub Management',async ({browser}) =>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    //Login check   
    await page.goto(BaseUri);
    await page.locator("#email").fill(userName);
    await page.locator("#password").fill(password);
    await page.locator('#login-btn').click();
    await expect (page.getByText('Browse Events →', { exact: true })).toBeVisible();

    //Create new event 

    await page.locator(".relative").first().click();
    await page.locator('a').filter({ hasText: 'Manage Events' }).first().click();
    await page.locator("[placeholder$='Event title']").fill("BHANDARA")
    await page.getByPlaceholder('Describe the event…').fill("Kojagiri Event ");
    const dropdown = page.locator("#category");
    await dropdown.selectOption("Festival");
    await page.getByLabel('City*').fill("Akola");
    await page.getByLabel('Venue*').fill("Sonar Galli Belkhed");
    await page.getByLabel('Event Date & Time*').fill('2027-01-23T10:30');
    await page.getByLabel('Price ($)').fill("100");
    await page.locator('#total-seats').fill("50");
    await page.getByRole('button', { name: '+ Add Event' }).click();

    await expect(page.getByText("Event created!")).toBeVisible();
    //await expect(page.getByText(/Event.*/)).toBeVisible();
    await page.locator('#nav-events').click();
    await expect(page.locator('#event-card').first()).toBeVisible();
    const events = page.locator('#event-card');
    const count = await events.count();
    let matchingEvent;

    for (let i = 0; i < count; ++i) {
        const eventCard = events.nth(i);
        const title = await eventCard.locator('h3').textContent();

        if (title?.trim() === eventName) {
            matchingEvent = eventCard;
            await expect(matchingEvent.locator('h3')).toBeVisible();
            break;
        }
    }

    await expect(matchingEvent, `Event "${eventName}" should be present`).toBeDefined();

   // const seatCount = page.getByText('43 seats available');
   // const text = await seatCount.innerText();
   // const seatBeforeBooking = parseInt(text, 10);
   // console.log(seatBeforeBooking);

    // Capture seat count before booking
  const seatsBeforeBooking = parseInt(await matchingEvent.getByText('seat').first().innerText());
  console.log(`Seats before booking: ${seatsBeforeBooking}`);

    await page.locator('a').filter({ hasText: 'Book Now' }).last().click();
    await expect(page.locator('#ticket-count')).toHaveText('1');
    await page.getByLabel('Full Name').fill('Vihana Sagar Lasurkar');
    await page.locator("input[data-testid$='customer-email']").fill('vihana@email.com');
    await page.getByPlaceholder('+91 98765 43210').fill('1234567890');
    await page.locator('.confirm-booking-btn').click();
    await expect(page.locator('.booking-ref').first()).toBeVisible();
    const bookingRef = await page.locator('.booking-ref').innerText();
    console.log(bookingRef);
    await page.getByRole('button', { name: 'View My Bookings' }).click();

    await expect(page).toHaveURL(`${BaseUri}/bookings`);
    const bookingCards = page.locator('#booking-card');
    const bookingCard = bookingCards.filter({ hasText: bookingRef }).first();
    await expect(bookingCard).toBeVisible();
    await expect(bookingCard.locator('.booking-ref')).toHaveText(bookingRef);
    await expect(bookingCard).toContainText(eventName);

    await page.locator('#nav-events').click();
    await expect(page.locator('#event-card').first()).toBeVisible();
    await matchingEvent.locator('a').filter({ hasText: 'BHANDARA' });
    await expect(matchingEvent.locator('h3')).toHaveText(eventName);
    
   // const seatsAfterBooking = page.getByText('42 seats available');
    //const textAfterBooking = await seatsAfterBooking.innerText();
    //const sCountAfterBooking = parseInt(textAfterBooking, 10);
    //await expect(sCountAfterBooking).toBe(seatsBeforeBooking - 1);
    //console.log(sCountAfterBooking);

    const seatsAfterBooking = parseInt(await matchingEvent.getByText('seat').first().innerText());
    console.log(`Seats after booking: ${seatsAfterBooking}`);

  // Booked 1 ticket — count must drop by exactly 1
     expect(seatsAfterBooking).toBe(seatsBeforeBooking - 1);
    

});