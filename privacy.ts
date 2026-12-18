export const PRIVACY_EFFECTIVE_DATE = "December 19, 2026";

export const PRIVACY_POLICY_TEXT = `Privacy Policy - Halal Scout
Effective Date: December 19, 2026
Operator: Personal project (individual). Not a company.
Privacy Contact: halalscouts@gmail.com


1) Scope
This Privacy Policy explains how Halal Scout (the "App") accesses, collects, uses, shares, retains, and deletes information when you use the App.

2) Summary
Halal Scout helps users find and contribute information about halal restaurants. The App may use your foreground location and device heading to show your position on the map. If you create an account or contribute content, we store account, profile, saved-place, review, rating, photo, report, and place-submission data in Supabase so the App can work. We do not sell personal data, do not run ads, and do not use data to track you across other apps or websites for advertising.

3) Information You Provide
Depending on how you use the App, you may provide:
- Account information, such as your email address, Supabase user ID, authentication session, the email address Google shares if you choose Google sign-in (Google also sends your name and profile photo link at sign-in; our sign-in system deletes them before they are saved, and the App never uses them), the email address Apple shares (your own or a private relay address) and Apple authentication identifiers if you choose Sign in with Apple (the App does not ask Apple for your name), and a record of which version of the Terms of Service you accepted and when.
- Profile information: your username, an optional profile photo and its link (avatar URL), and username-change metadata. Your profile does not include your name.
- Restaurant contributions, such as reviews, ratings, helpful votes, uploaded restaurant photos, uploaded review photos, saved places, place submissions, report reasons, and report details.
- The list of users you block, which is visible only to you.
- Support or legal communications if you contact us by email.

Restaurant venue records, public reviews, ratings, and public photos are intended to be visible to other users. Do not submit private information in reviews, place submissions, reports, usernames, or photos.

4) Location and Device Permissions
If you allow location permission, the App accesses your foreground device location and heading while the App is open to show your position, show the direction you are facing, recenter the map, and sort or display nearby places. The App does not request background location permission and does not store your precise device location in our Supabase database.

To revoke location permission at any time on your iPhone or iPad, open Settings > Privacy & Security > Location Services, tap Halal Scout, then select Never. To share only your approximate location, leave access enabled and turn off Precise Location on the same screen.

Map tile providers and network providers may receive technical request information, such as IP address and requested map tile coordinates, when map tiles load. Requested map tiles may reveal the map area being viewed.

5) Photos and Media
If you choose to upload a profile photo, restaurant photo, or review photo, the App accesses the photo you select, processes it for upload, and stores the uploaded image in Supabase Storage at a public web address. Other users see your uploaded profile, restaurant, and review photos in the App, and anyone who has a photo's web address can open it outside the App without signing in.

Your profile photo is optional and public: other users see it next to your username on your reviews and photos. The only profile photo is one you upload yourself in Edit profile. The App never uses your Google account photo, and Sign in with Apple does not share a photo. You can remove your profile photo at any time in Edit profile.

6) Automatically Collected Technical Information
Supabase, Edge Functions, storage services, authentication providers, app stores, operating systems, and map/tile providers may process technical data needed to operate the App, such as IP address, request headers, device or browser information, crash or diagnostic information, timestamps, and security logs. We use this information for app functionality, security, abuse prevention, troubleshooting, and legal compliance.

Each time the App starts, it asks Expo's update service (EAS Update) whether a newer version of the App is available, and downloads it if so. That request sends your IP address, your device platform, the App and update versions, and a random installation ID that the App creates on your device. The installation ID stays the same until you reinstall the App or clear its data, and the App never links it to your account. If the App failed to start after an update, the next request also includes a short error message and the IDs of the failed updates. Expo uses this information to deliver updates and to count installs and failed updates, and does not use it for advertising.

7) Local Device Storage
The App may store data on your device, including authentication session data, guest-mode state, the Terms version you accepted as a guest and when, map tile preference, distance-unit preference, cached restaurant details, cached photo previews, a random installation ID used for App updates (see section 6), and other app cache data. You can remove local app data by signing out where applicable, deleting your account where applicable, or clearing/uninstalling the App from your device.

8) How We Use Information
We use information to:
- Provide map, search, restaurant-detail, review, photo, saved-place, and profile features.
- Authenticate users and maintain sessions.
- Show user-generated content and attribution.
- Enforce rate limits, prevent abuse, moderate content, and respond to reports.
- Process account deletion requests.
- Provide support, debug issues, maintain security, and comply with legal obligations.

9) How We Share Information
We share information only as needed to operate the App, including with:
- Supabase, which provides database, authentication, storage, and Edge Function infrastructure.
- Upstash, which rate-limits requests to prevent abuse and caches public restaurant data. Rate limits are counted against a one-way, keyed hash of your IP address, kept for about one minute; Upstash never receives the IP address itself.
- Resend, which emails us a notice when a signed-in user submits a report, so we can review it. The notice contains only the report's random ID and a link to our private moderation table; it never includes the report's reason or note, who sent it, or who or what was reported.
- Google, if you choose Google sign-in.
- Stadia Maps, which serves the map tiles (built from OpenMapTiles and OpenStreetMap data) when the map loads. Map tile requests go only to Stadia Maps.
- Expo, which delivers updates to the App (see section 6).
- Apple, Google, and operating-system services as needed for app distribution, permissions, authentication redirects, diagnostics, and platform functionality.
- Legal, safety, or compliance recipients if required by law, to protect rights and safety, or to investigate abuse.

We confirm that the service providers listed above that process user data for us (Supabase, Upstash, Resend, Expo, and Stadia Maps) provide the same or equal protection of user data as stated in this Privacy Policy and as required by Apple's App Store Review Guidelines. If you choose Google sign-in or Sign in with Apple, Google or Apple handles that sign-in under its own privacy policy.

We do not sell personal data. We do not share personal data with advertising networks for targeted advertising.

Do Not Track: some browsers and devices let you send a "Do Not Track" signal. The App does not track you across other apps or websites over time, so it treats every user the same and does not change how it works when it receives one. The service providers listed above receive technical information, such as your IP address, only to provide their services to the App; we do not let advertising or analytics companies collect information about your use of the App to follow you across other apps or websites.

10) Public Content
Content you submit for public app features may be visible to other users, including reviews, ratings, restaurant photos, review photos, usernames, profile photos, and restaurant venue information. Uploaded photos can also be opened outside the App by anyone who has their web address (see section 5). Each public review and photo also carries your account's user ID, a random code that the App uses to show your username and photo and to let other users block or report you. Anyone who loads restaurant details can receive this ID, and it also appears in the web addresses of the photos you upload. It does not reveal your email address or your sign-in details. Your sign-in email is private. Public restaurant venue records are not deleted just because a user account is deleted.

Signed-in users can privately report a review, photo, restaurant, or profile (for example, an offensive username or profile photo). Reports are seen only by us, not by other users or by the person reported.

11) Data Retention
We keep account and profile data while your account exists. We keep reviews, ratings, photos, saved places, votes, place submissions, and related records as needed to provide App features, moderate content, prevent abuse, comply with legal obligations, and maintain backups.

If you delete your account through Settings, the App deletes your auth user, profile, profile avatar, saved places, votes, reviews, review photos, restaurant photos, place submissions, blocked-users list, Terms acceptance records, and the reports you submitted. If your account uses Sign in with Apple, the App asks you to verify with Apple and then requests revocation of the Apple authorization before completing deletion. If Apple verification is unavailable on your device and no Apple credentials can be obtained, you may confirm deletion with manual Apple disconnection afterward. The App provides instructions for your Apple Account settings. Temporary connection failures or server configuration problems do not automatically switch to manual disconnection; the App asks you to retry after the problem is resolved.

If you use Sign in with Apple, Apple notifies us when you stop using Sign in with Apple with the App or delete your Apple Account. If you stop using it with the App, we sign you out on all your devices and keep your account, so you can sign in again. If you delete your Apple Account, we delete your account the same way as Settings > Delete account; if your account can also sign in with Google, we remove only the Apple sign-in and sign you out.

Reports about your content and a minimal moderation archive may retain your former Supabase user ID, one-way hashes of your normalized account email and Apple provider identifier where applicable, report count, ban or restriction status, moderation reason, and relevant dates for up to 24 months. We use this restricted record only to preserve abuse evidence and enforce an existing ban or restriction if the same email or Apple identity creates another account. Reports about your profile itself are deleted with your account; only the report count is kept in that archive.

Every account deletion also leaves a deletion record containing your former Supabase user ID, a one-way hash of your normalized account email (or, for an account without an email address, of its user ID), and the deletion date, kept for up to 24 months for security, abuse prevention, and audit purposes.

These restricted records, including the reports about your content, are not public, are not used for advertising, and are deleted automatically by a daily cleanup once their retention period ends. Restaurant venue records are public data and are not deleted with a user account. Backup, logging, or security records may persist for a limited period according to provider retention practices.

12) Account Deletion and Privacy Requests
You can start account deletion in the App from Settings > Delete account. Sign in with Apple users are asked to reauthenticate so the App can revoke Apple authorization. You may also contact halalscouts@gmail.com to ask privacy questions or request help with access, deletion, or correction. We may need to verify your identity before acting on account-specific requests.

You can turn off location access without deleting your account. See Section 4 for instructions.

13) Security
We use HTTPS/TLS for network requests and rely on Supabase authentication, row-level security policies, storage controls, and Edge Functions to protect data. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.

14) Children
The App is not directed to children under 13. If you believe a child under 13 provided personal information, contact us so we can take appropriate action.

15) International Processing
Your information may be processed and stored in the United States or other countries where our service providers operate. Data protection laws may differ from those in your location.

16) Changes to This Policy
We may update this Privacy Policy from time to time. The Effective Date will show the latest version. If changes are material, we will provide notice as appropriate, such as by updating this in-app policy.

17) Contact
Questions, privacy requests, or complaints: halalscouts@gmail.com
`;
