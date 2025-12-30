Create a progressive web application (PWA) as follows:
- the app is called "memory-journal"
- its purpose is to be a personal journal mostly about memory problems
  - the app runs locally on a linux machine and does not need an account or authentication
  - the app will be a PWA installable on Linux, Windows and Android tablet or phone
- functionality:
  - each entry is identified by a date and time and a unique id
  - when an entry is created, it is given  a unique id and a date and time down to the second
  - entries will not be modified or deleted once they are created
  - there will be a button to create a new journal entry
  - there will be a button to view a list of journal entries 
  - there will be a button to download a markdown file of all journal entries
    - the markdown file will be named "journal.md"
    - it will have a first level title of "Memory Journal"
    - it will have a second level title for each entry
    - the second level titles will have date and time of creation
  
- frontend:
  - use vite vanilla framework
  - use typescript
  - use tailwindcss
  - appearance:
     is futuristic steampunk 
    - use the supermassive-black-hole.webp image as the background
    - add some inobtrusive animations

- backend:
  - use express framework
  - use typescript
  - use sqlite
  - supports download of the journal.md markdown file

- database:
  - use sqlite database as the backend
