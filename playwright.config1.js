// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { workers } from 'node:cluster';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  retries: 1,
  workers: 3,
  /* Maximum time one test can run for */
  timeout: 40*1000,
  expect : {
    timeout: 40*1000,
  },
  reporter : 'html',
  projects: 
  [
    {
      name : 'chrome',
      use: 
      {
        actionTimeout: 0,
        navigationTimeout: 0,
        browserName : 'chromium' ,
        headless : false,
        screenshot : 'on',
        video : 'retain-on-failure',
        trace : 'on'
       // viewport : {width: 720, height: 720}
       //ignoreHttpsErrors : true
       //permissions : ['geolocation'],
      }
    },
    {
      name : 'firefox',
      use: 
      {
        actionTimeout: 0,
        navigationTimeout: 0,
        browserName : 'firefox' ,
        headless : true,
        screenshot : 'off',
        video : 'retain-on-failure',
        trace : 'on'
      }
    }
  ]
  

    
});
   
module.exports = config
