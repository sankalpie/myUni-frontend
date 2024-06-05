# MyUni Documentation
This is where analytical documentation about the project will be hosted.(The main README will be more for branding and showcasing the project)
I used the vite-plugin-checker for help in typechecking 
After installing it, a separate file called "vite.config.ts" is created, you can copy this code to be able to see the type errors 
`
import { defineConfig } from 'vite';
import checker from 'vite-plugin-checker';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    checker({
      typescript: true,
    }),
  ],
});
`

## Done
* Register/Sign In UI, flow. Routing for Register and signin

## To-do
* Handling the password reset 
* Handling the verification code - If user registers using local registration option (not the google auth option), then and OTP (one time password) will be sent to user email, which needs to be verified, so, the frontend for this is to be made.

## Goals


## Features Completed
[ ] 1
[ ] 2