# Manual authentication testing guide

These checks are intentionally kept outside `src` so they are not bundled into the production application.

## Fresh login

1. Clear application local storage.
2. Open `/login` and sign in with valid credentials.
3. Confirm direct navigation to the correct dashboard without a protected-page flash.

## Protected route access

1. Clear local storage and open `/user/dashboard` directly.
2. Confirm a loading state appears briefly, followed by a redirect to `/login`.

## Session restore

1. Sign in, open a dashboard, and refresh the page.
2. Confirm the dashboard remains available after authentication hydration.

## Role and status checks

1. Test user, organization, admin, and field-role accounts.
2. Attempt another role's protected route and confirm redirection to the correct dashboard.
3. Verify `active`, `ACTIVE`, `verified`, and missing-status responses behave consistently.

## Logout cleanup

1. Sign in and add unrelated local-storage keys.
2. Log out and confirm only authentication data is removed.

## Corrupted session data

1. Sign in, set `authUser` to invalid JSON in DevTools, and refresh.
2. Confirm the session is cleared without a rendering crash.
