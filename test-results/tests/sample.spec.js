import { test, expect } from '@playwright/test';

test('This is my fist test', async function({ page })  {
    expect(2).toBe(1)


});

test.skip('This is my Second test', async function({ page })  {
    expect(2).toBe(3)
    
  
});

test('This is my Third test', async function({ page })  {
    expect("Mukesh Ambani").toContain("Mukesh")
    expect(true).toBeTruthy()
    
  
});
test('This is my fouth program', async function ({page}) {

    expect(true).toBeFalsy()
})
test ('This is my fith program', async function ({page}) {
    expect("Mukesh Ambani".includes("Ambani")).toBeTruthy()
})