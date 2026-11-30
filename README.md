# Lead Tracker — Mobile-Friendly Link Manager
Lead tracker app let us save the url and delete,This is a progressive web app which is added to the home screen
A lightweight, mobile-friendly web application for collecting and revisiting useful website links. Built with HTML, CSS, JavaScript (ES modules), and Firebase Realtime Database, the project explores dynamic UI updates and cloud-based data storage.

**Repository: Lead_trackers_mobile_app**

**Features**
- Save links: Enter a website URL and select Save Lead.
- View saved links: Display stored URLs as clickable links.
- Firebase data storage: Save and retrieve links using Firebase Realtime Database.
- Live list updates: Listen for changes in the database and update the list in the browser.
- Clear saved links: Use Delete All Leads to remove the entire stored collection.
- Mobile-friendly layout: A compact interface with a web app manifest and app icons for home-screen use.
- 

| **Technology**                 | How it is used 
| HTML5                      | Page structure and input controls 
| CSS3                       | Application layout and styling 
| JavaScript (ES modules)    | Event handling, DOM updates, and application logic 
| Firebase Realtime Database | Cloud storage and real-time change listeners 
| Web App Manifest           | Mobile app metadata and icons 


**How it works**
1. Enter a website URL in the input field.
2. Click Save Lead to add it to the Firebase database.
3. The application displays saved links in a list; selecting a link opens the website in a new tab.
4. Click Delete All Leads to clear the entire collection.
Note: The current version uses a shared leads database path and does not include user accounts. Do not save private or sensitive links. Firebase security rules must restrict access appropriately before any public deployment.

**Run locally**
1. Clone the repository:
   git clone https://github.com/sl-maravante/Lead_trackers_mobile_app.git
   cd Lead_trackers_mobile_app
2. Open the folder in Visual Studio Code or another editor.
3. In index.js, configure the Firebase Realtime Database URL for a Firebase project you control, and set secure database access rules.
4. Run the application using a local web server (such as Live Server in VS Code). JavaScript imports require a supported browser environment.
5. Open the local page in your browser to test the application.
   
**Project structure**
Lead_trackers_mobile_app/
├── index.html            # Interface and controls
├── index.css             # Layout and styling
├── index.js              # Application logic and Firebase integration
├── site.webmanifest      # Web app metadata
├── favicon_io/           # Favicon assets
└── *.png / favicon.ico   # App and browser icons

**What I practiced**
- Manipulating the DOM using JavaScript
- Rendering lists of links dynamically
- Integrating Firebase Realtime Database
- Subscribing to real-time database updates
- Designing a compact, mobile-oriented web interface
  
**Future improvements**
- Validate URLs before saving and render links safely to prevent HTML injection.
- Add Firebase Authentication and per-user data storage.
- Add the ability to delete or edit individual links.
- Improve empty-state handling and error messages.
- Enhance keyboard accessibility and responsive styling.
- Complete the web app manifest metadata and evaluate full PWA installability and offline support.
