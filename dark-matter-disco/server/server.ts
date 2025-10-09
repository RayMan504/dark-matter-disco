import express from 'express';
const app = express();
import { youTubeSearch } from './helpers/youtube-helpers.js';
import { updateStars, getAchievement, updateAchievement, unlockedAchievements } from '../database-postgres/helpers.js';
import users from './routes/users.js';
import friends from './routes/friends.js';
import { createServer } from "http";
import { Server, Socket } from "socket.io";
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// TODO: import web socket connection from websocket.ts

const redirectApp = express();
const port = 8080;

//redirects http traffic to https
redirectApp.listen(8081, () => {
  console.log('redirect server on 8081');
})

redirectApp.use((req, res) => {
 console.log('redirecting to https ...')   
 res.redirect('https://disco.darknrgy.com');
});


// Middleware
app.use((req, res, next) => {
    next();
})

app.use(express.json());

// Routes
app.use('/user', users);
//use friend routes for friend endpoint
app.use('/friend', friends);


//serve static assets
app.use(express.static(join(__dirname, '../dist/dark-matter-disco')))


// Can we move below to routes?

// endpoint to search YouTube using API, uses helper function to make call to YouTube and return results
// app.get('/search/youtube', (req, res) => {
//     youTubeSearch(req.query.query).then((response) => {
//         res.send(response);
//     })
// })

// endpoint for /user/stars, put request to update users starCount, uses helper function to query and update db.
app.put('/user/stars', (req, res) => {
    updateStars(req.body.username).then((response) => {
        res.sendStatus(201);
    })
})

// endpoint for /achievement, gets all the achievements from database using helper function.
app.get('/achievement', (req, res) => {
    getAchievement().then((response) => {
        res.send(response);
        // res.sendStatus(200);
    })
})

// endpoint for /achievment, updates the userAchievements join table when user gets new achievement
app.post('/achievement', (req, res) => {
    const username = req.body.username;
    const achievementID = req.body.achievementID;
    updateAchievement(username, achievementID);
})

// endpoint for /userAchievements, allows us to search the database for unlocked achievements by current user, calls helper function to query db
app.get('/userAchievements', (req, res) => {
    const username = req.query.username;
    unlockedAchievements(username as string).then((achievement) => {
        let result = achievement[0].achievements.map((achieve) => achieve.badgeUrl);
        res.send(result);
    })
})


app.listen(port, '0.0.0.0' , () => {
    console.log(`listening on ${port}`)
});





