/*

- server create krna 
- server ko config karna 



*/

const express = require('express');
const app = express(); /*server create ho jata h */

app.use(express.json()); // middleware jo json data ko parse krta h
const notes = []

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.post('/notes', (req, res) => {
    const note = req.body;
    notes.push(note);
    console.log(notes)
    res.status(201).send('Note created');
});     

app.get('/notes', (req, res) => {
    res.json(notes);
});

app.delete("/notes/:index", (req, res) => {
    console.log(req.params.index) 
});

// PATCH /notes/:index 
// req..body = {description :- "sample modified description."}

app.patch("/notes/:index", (req, res) => {
    notes[req.params.index].description = req.body.description;
    notes[req.params.index].title = req.body.title;
    res.send("Note Updated successfully");  
})



module.exports = app;