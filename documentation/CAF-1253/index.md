# CAF-1253: Authenticator app sign-in

Organisation sign-in for WebCAF. After a one-time code to the email address they enter, the user enters a security code from an authenticator app they already have. People who do not have an app yet can set one up. The separate 6-digit WebCAF email code is not part of this journey.

## As-is

This is the live service the team photographed. It is not built in this prototype.

After the email address, the service sends a 9-digit one-time code to the work email. The user then enters a separate 6-digit WebCAF email code on a “Check your email” page. The SSO password is not in this prototype, and this journey skips it.

## Journey

The choice page “Choose how to get security codes” is skipped. Nothing in this journey links to it. The file is still in the prototype.

### 1. Enter your email address

Hint: We’ll use this to verify your email address. Remember me. Continue. Cancel.

`/webcaf/complete/current/sign-in`

### 2. Enter your one-time code

The first sentence uses the email address they typed. The label “Enter your one-time code” is bold. The hint is “For example, 123-456-789”. The code expires after 10 minutes. There is no back link. Continue, then a Cancel link to the email page.

`/webcaf/complete/current/enter-one-time-code`

### 3. Enter the security code from your authenticator app

This is the default page after the one-time code. It is for people who already use an authenticator app when they sign in. The label “Enter the security code” is bold. The hint is “This is the 6-digit number shown in your authenticator app”. There is no back link. Continue goes to the GovAssure lead account. Cancel goes to the email page. “I do not have an authenticator app set up yet” goes to first-time setup.

`/webcaf/complete/current/enter-authenticator-code`

### 4. Set up an authenticator app

This page is for people who do not have an authenticator app yet. They open an app, scan the QR code or enter the secret key, then enter the 6-digit security code the app shows. They can use any authenticator app, including Microsoft Authenticator, Okta Verify, Ente Authenticator and AEGIS Authenticator. The QR code and secret key are prototype samples. The secret key is for the prototype and is not a real secret. “I already have an authenticator app” goes back to the security code page. There is no back link. Cancel goes to the email page.

`/webcaf/complete/current/set-up-authenticator`

### 5. GovAssure lead account

`/webcaf/complete/current/my-account-dept`

## What this prototype does

- While signed out, the header shows Guidance only. My account and Sign out are hidden.
- The prototype does not send email and does not check a real authenticator code. Any code continues.
- Review, peer review and TIP still post to their own check-email pages. Those journeys were not changed.

## Still to agree

- Real email delivery
- Real authenticator enrolment
- Whether reviewer sign-in gets the same flow
- The old check-email page still exists for other journeys
