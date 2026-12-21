# RecallCheck

## Project Description
RecallCheck shows grocery shoppers and food recall notices posted by the USDA without having to search for every product they may p
## Target Browsers

Desktop users of Google Chrome, Microsoft Edge and Mozilla Firefox

## Live Website

[RecallCheck](https://377-final-project-ivory.vercel.app)



---

## Developer Manual
[Developer Manual](docs/DeveloperManual.md)

### Installation
- Install Node.js and Git.
- Clone the repository and install the required dependencies.
```bash
git clone https://github.com/rileyou/377FinalProject.git
cd 377FinalProject
npm install
```

- Yo need a Supabase project and a table named `watchlist` with the following columns.

| Column | Data Type |
|--------|-----------|
| id | int8 (Primary Key, Auto-generated) |
| created_at | timestamptz (Default now()) |
| title | text |
| recall_date | date |
| url | text |

- Configure the appropriate select and insert permissions for the server.

- Create a `.env` file

```env
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
```

### Running the Application

- Open a terminal in the main project directory and run the following command:

```bash
node index.js
```
- Open http://localhost:3000 in your browser.

### Testing

The application can be only be tested manually

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/recalls | Retrieves up to 50 recall notices and public health alerts from the USDA FSIS Recall API. |
| GET | /api/watchlist | Retrieves all saved recall notices from the Supabase watchlist table. |
| POST | /api/watchlist | Saves a recall notice to the Supabase watchlist table using its title, recall_date and url. |

### Known Bugs and Future Development

**Known Bugs and Limitations**

- Users can save the same recall to the watchlist multiple times.
- Search results are limited to 50 notices retrieved from the USDA API
- All users share the one watchlist rather than individual watchlists.

**Planned Improvements**

- Prevent duplicate watchlist entries.
- Allow users to remove saved recalls.
- Implement individual user accounts and personal watchlists.