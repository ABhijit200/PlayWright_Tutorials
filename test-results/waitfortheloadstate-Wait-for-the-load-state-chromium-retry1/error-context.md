# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: waitfortheloadstate.spec.js >> Wait for the load state
- Location: tests\waitfortheloadstate.spec.js:3:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 6
Received: 8
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6] [cursor=pointer]:
        - img "logo" [ref=e7]
        - heading "Learn Automation Courses" [level=1] [ref=e8]
      - generic [ref=e9]:
        - img "menu" [ref=e10] [cursor=pointer]
        - generic [ref=e11]:
          - generic [ref=e12]:
            - text: Learn Automation Courses
            - img "delete" [ref=e13] [cursor=pointer]
          - generic [ref=e14]:
            - link "Home" [ref=e15] [cursor=pointer]:
              - /url: /
              - generic [ref=e16]: Home
            - link "Practise" [ref=e17] [cursor=pointer]:
              - /url: /practise
              - generic [ref=e18]: Practise
            - button "Log in" [ref=e19] [cursor=pointer]
  - generic [ref=e21]:
    - generic [ref=e24]:
      - heading "Sign Up" [level=2] [ref=e25]
      - textbox "Name" [ref=e26]
      - textbox "Email" [ref=e27]
      - textbox "Password must be atleast 6 characters" [ref=e28]:
        - /placeholder: Password
      - heading "Interests" [level=4] [ref=e29]
      - generic [ref=e30]:
        - generic [ref=e31]:
          - checkbox "PHP" [ref=e33]
          - generic [ref=e34]: PHP
        - generic [ref=e35]:
          - checkbox "MySQL" [ref=e37]
          - generic [ref=e38]: MySQL
        - generic [ref=e39]:
          - checkbox "test" [ref=e41]
          - generic [ref=e42]: test
        - generic [ref=e43]:
          - checkbox "Playwright" [ref=e45]
          - generic [ref=e46]: Playwright
        - generic [ref=e47]:
          - checkbox "Selenium" [ref=e49]
          - generic [ref=e50]: Selenium
        - generic [ref=e51]:
          - checkbox "JMeter" [ref=e53]
          - generic [ref=e54]: JMeter
        - generic [ref=e55]:
          - checkbox "cloud" [ref=e57]
          - generic [ref=e58]: cloud
        - generic [ref=e59]:
          - checkbox "Playwright for dummies" [ref=e61]
          - generic [ref=e62]: Playwright for dummies
      - heading "Gender" [level=4] [ref=e63]
      - generic [ref=e64]:
        - generic [ref=e65]:
          - radio [checked] [ref=e66]
          - generic [ref=e67]: Male
        - generic [ref=e68]:
          - radio [ref=e69]
          - generic [ref=e70]: Female
      - generic [ref=e71]:
        - heading "State:" [level=4] [ref=e72]
        - combobox [ref=e73]:
          - option "Andhra Pradesh"
          - option "Arunachal Pradesh"
          - option "Assam"
          - option "Bihar"
          - option "Chhattisgarh"
          - option "Goa"
          - option "Gujarat"
          - option "Haryana"
          - option "Himachal Pradesh"
          - option "Jammu and Kashmir"
          - option "Jharkhand"
          - option "Karnataka"
          - option "Kerala"
          - option "Madhya Pradesh"
          - option "Maharashtra"
          - option "Manipur"
          - option "Meghalaya"
          - option "Mizoram"
          - option "Nagaland"
          - option "Odisha"
          - option "Punjab"
          - option "Rajasthan"
          - option "Sikkim"
          - option "Tamil Nadu"
          - option "Telangana"
          - option "Tripura"
          - option "Uttarakhand"
          - option "Uttar Pradesh"
          - option "West Bengal"
          - option "Andaman and Nicobar Islands"
          - option "Chandigarh"
          - option "Dadra and Nagar Haveli"
          - option "Daman and Diu"
          - option "Delhi"
          - option "Lakshadweep"
          - option "Puducherry"
      - generic [ref=e74]:
        - heading "Hobbies:" [level=4] [ref=e75]
        - listbox [ref=e76]:
          - option "Playing" [ref=e77]
          - option "Reading" [ref=e78]
          - option "Swimming" [ref=e79]
          - option "Singing" [ref=e80]
          - option "Dancing" [ref=e81]
      - button "Sign up" [disabled] [ref=e82]
      - link "Already a user? Login" [ref=e83] [cursor=pointer]:
        - /url: /login
    - img "Login" [ref=e85]
  - generic [ref=e87]:
    - generic [ref=e88]:
      - heading "Learn Automation By Mukesh Otwani" [level=3] [ref=e89]
      - heading "©2023 All rights reserved" [level=2] [ref=e90]
    - generic [ref=e91] [cursor=pointer]:
      - link [ref=e92]:
        - /url: https://youtube.com/MukeshOtwani
        - img [ref=e93]
      - link [ref=e96]:
        - /url: https://twitter.com/MukeshOtwani
        - img [ref=e97]
      - link [ref=e99]:
        - /url: https://www.linkedin.com/in/mukesh-otwani-93631b99/
        - img [ref=e100]
      - link [ref=e102]:
        - /url: https://www.facebook.com/groups/256655817858291
        - img [ref=e103]
```

# Test source

```ts
  1 | const {test,expect} = require('@playwright/test')
  2 | 
  3 | test("Wait for the load state", async function ({page}){
  4 |     await page.goto("https://freelance-learn-automation.vercel.app/login");
  5 |     await page.getByText("New user? Signup").click();
  6 |     await page.waitForLoadState("networkidle")
  7 |     const count = await page.locator("//input[@type='checkbox']").count();
> 8 |     expect(count).toBe(6);
    |                   ^ Error: expect(received).toBe(expected) // Object.is equality
  9 | })
```