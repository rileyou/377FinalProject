const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

app.get('/', (req, res) => {
  res.sendFile('public/Customers.html', { root: __dirname });
});

app.get('/api/watchlist', async (req, res) => {
  console.log('Attempting to get watchlist...');

  const { data, error } = await supabase.from('watchlist').select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to retrieve your data',
    });
  } else {
    console.log(`Recieved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});
app.get('/api/recalls', async (req, res) => {
  console.log('Attempting to get all Recalls');
  const response = await fetch("https://www.fsis.usda.gov/fsis/api/recall/v/1", {
    headers: {
      "Accept": "application/json",
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36"
    }
});  console.log(response.status);
if (!response.ok) {
  res.statusCode = 502;
  res.json({ message: "Could not retrieve USDA recalls" });
  return;
}
  const data = await response.json();
  

  //slice to stay under vercel limit
  const filteredRecalls = data.slice(0, 50);
  res.json(filteredRecalls);
});

app.post('/api/watchlist', async (req, res) => {
  console.log('Attempting to save recall...');
  console.log(`Request: ${JSON.stringify(req.body)}`);

  const title = req.body.title;
  const recall_date = req.body.recall_date;
  const url = req.body.url;

if (!title || !recall_date || !url) {
  res.statusCode = 400;
  res.json({ Message: 'missing required information'});
  return;
}
  const { data, error } = await supabase
    .from('watchlist')
    .insert([
      {
        title: title,
        recall_date: recall_date,
        url: url,
      },
    ])
    .select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to save your data',
    });
  } else {
    console.log(`Saved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.listen(port, () => {
  console.log(`App is available on port: ${port}`);
});
