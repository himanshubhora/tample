UTTARAKHAND TEMPLE LOCATOR & INFORMATION PORTAL

FILES
- index.html: Main website. Registration/login is required before the home page is shown.
- style.css: Shared website design and responsive layout.
- app.js: District directory, temple details, image lookup and user submissions.
- admin.html: Separate Admin Panel page (not linked in the public home-page navigation).
- admin.js: Admin review/approve/reject functions.

RUN
1. Extract this ZIP.
2. Open the extracted folder in VS Code.
3. Use Live Server and open index.html.
4. New visitors see the registration screen first. Existing registered users can log in.
5. Admin page is a separate file: admin.html. Demo PIN: 2468.

DISTRICTS
The directory is ordered Kumaon first (UK01–UK06) and Garhwal next (UK07–UK13). District cards show the district registration codes: UK01 Almora, UK02 Bageshwar, UK03 Champawat, UK04 Nainital, UK05 Pithoragarh, UK06 Udham Singh Nagar, UK07 Dehradun, UK08 Haridwar, UK09 Tehri Garhwal, UK10 Uttarkashi, UK11 Chamoli, UK12 Pauri Garhwal, UK13 Rudraprayag. The built-in list contains five entries per district (65 entries total). Some entries are sacred sites such as a cave shrine or a Sikh gurdwara; they are labelled accurately rather than being falsely called Hindu temples.

PHOTOS
The site now searches Wikipedia page thumbnails first and Wikimedia Commons second, using the temple name and district. The returned source is shown under the photo. If no sufficiently matching image is available or the visitor is offline, the site displays a labelled placeholder instead of showing an unrelated temple photo. Therefore, the site attempts to load a real image for every listing, but a real photo cannot be guaranteed for every entry from public sources. Internet access is required for online photo lookup.

AUTHENTICATION / ADMIN LIMITATIONS
This is a front-end demonstration. Registration, login, submissions and admin approvals are stored in this browser only. Passwords are not securely protected in this demo. The demo PIN is not secure. A real public website needs a server backend, database, password hashing, server-side admin permissions and managed image storage.

HEADER UPDATE
- Removed the personal “Hi, [name]” greeting from the public website header. The account name remains only in the registration records in the local demo admin panel.

GOOGLE MAPS PHOTOS
- This build does not download or scrape photos from Google Maps. Google Maps Platform requires the official Places API for place photos, including API-key setup, current photo retrieval, and required author attribution. Photo URIs must not be cached. See https://developers.google.com/maps/documentation/places/web-service/place-photos and https://developers.google.com/maps/documentation/places/web-service/policies.
- Existing image lookup continues to use Wikipedia and Wikimedia Commons with source credits. A Google Places API integration needs a properly restricted API key and a suitable billing-enabled Google Cloud project.
