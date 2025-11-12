# Web Development Project 7 - Crewmate Creator

Submitted by: **Louis Miguel Sabaricos**

This web app: **allows users to create, view, edit, and delete custom crewmates with unique attributes such as name, color, and speed. Each crewmate is saved in a Supabase database and can be viewed in a detailed gallery view sorted by creation time.**

Time spent: **6–7 hours spent in total**

---

## ✅ Required Features

The following **required** functionality is completed:

- [x] **The web app contains a page that features a create form to add a new crewmate**
  - Users can name the crewmate  
  - Users can set the crewmate’s attributes by clicking on one of several values  

- [x] **The web app includes a summary page of all the user’s added crewmates**
  - Displays all the created crewmates in a gallery  
  - Sorted by creation date, with the newest crewmates appearing first  

- [x] **A previously created crewmate can be updated from the list of crewmates in the summary page**
  - Each crewmate has an edit button that opens an update form  
  - Changes reflect instantly on both the edit form and summary page  

- [x] **A previously created crewmate can be deleted from the crewmate list**
  - Crewmates can be removed using the edit form  
  - Deleted crewmates are immediately removed from the gallery  

- [x] **Each crewmate has a direct, unique URL link to an info page about them**
  - Clicking “Details” navigates to a dedicated info page  
  - The detail page shows extra info about the crewmate  
  - Users can navigate to the edit form from the detail page  

---

## Optional Features (not required but available)

- [ ] Category system for restricting attributes  
- [ ] Summary statistics of all crewmates  
- [ ] “Crew success” metric based on attributes  

---

## Additional Features Implemented

- [x] Connected to **Supabase** for persistent storage  
- [x] Fully responsive layout with dark theme styling  
- [x] Real-time data updates (auto-refresh gallery after changes)  

---

##  Video Walkthrough

Here’s a walkthrough of implemented user stories:

<img src='./walkthrough-crewmates.gif' title='Video Walkthrough' width='400' alt='Video Walkthrough' />

GIF created with **ScreenToGif** on Windows.

---

## Notes

- The main challenge was configuring Supabase correctly and ensuring environment variables (`.env`) were set up securely.  
- Debugging Supabase permissions (RLS policies) was key to enabling CRUD operations from the app.

---

## License

    Copyright 2025 Louis Miguel Sabaricos

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0
