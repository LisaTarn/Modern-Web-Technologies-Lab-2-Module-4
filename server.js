// import the Express module
const express = require ('express');

const app = express();
const port =  process.env.PORT || 3000;

// function that uses setTimeOut to simulate the API call that returns your data after 1 second.

function getDataCallback(callback){
    setTimeout(() => {
        const data = {id: 1, name: 'Lisa'};
        callback(null, data);
    }, 1000);
}

// function wrapped in a promise

function getDataPromise() {
    return new Promise ((resolve) => {
        setTimeout(() => {
            resolve({id: 2, name: 'Lisa'});
        }, 1000);
    });
}

// function rewritten using async await

async function getDataAsync(){
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {id: 3, name: 'Lisa'};
}

// function using fs.promises to read file asynchronously

const fs = require('fs').promises;

async function readFileAsync() {
    try {
        const content = await fs.readFile('filetoread.txt', 'utf8');
        return content;
    } catch (err){
        throw new Error('File read failed: ' + err.message);
    }
}

// helper function to return a promise that resolves as ms miliseconds

function simulateDelay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// chain function that uses the helper function

async function chainedSteps() {
  const steps = []
    try{
        await simulateDelay(500);
        steps.push("Login Complete");
        await simulateDelay(500);
        steps.push('Fetched user data');
        await simulateDelay(500);
        steps.push('Rendered UI');
        return steps;
    } catch(err){
        throw new Error("Chain failed: " + err.message);
    }
}

// Create endpoints for each step with error handling

app.get('/callback', (req, res) => {
  getDataCallback((err, data) => {
    if (err) return res.status(500).send('Callback error');
    res.json(data);
  });
});

app.get('/promise', (req, res) => {
  getDataPromise()
    .then(data => res.json(data))
    .catch(err => res.status(500).send('Promise error'));
});

app.get('/async', async (req, res) => {
  try {
    const data = await getDataAsync();
    res.json(data);
  }catch (err) {
    res.status(500).send('Async error');
  }
});

app.get('/file', async (req, res) => {
  try {
    const content = await readFileAsync();
    res.send(content);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.get('/chain', async (req, res) => {
  try {
    const result = await chainedSteps();
    res.send(result);
  } catch (err) {
    res.status(500).send(err.message);
  }
});


app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

