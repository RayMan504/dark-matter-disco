import { Sequelize, STRING, INTEGER } from 'sequelize';
import { Achievements, Friends, User, UserAchievements } from './model-types';
// Option 1: Passing parameters separately
// const sequelize = new Sequelize(process.env.DBNAME || 'postgres', process.env.USERNAME || 'root', process.env.PASSWORD || 'root', {
//   host: process.env.HOSTNAME || 'localhost',
//   dialect: 'postgres'
// });


const name = process.env.DB_NAME || 'postgres';
const username = process.env.DB_USERNAME || 'postgres';
const password = process.env.DB_PASSWORD || '';

const sequelize = new Sequelize(name, username, password, {
  host: process.env.DB_HOSTNAME || 'localhost',
  dialect: 'postgres',
});

sequelize.sync({
  force: true, // Drops info in database for testing
});



// Option 2: Passing a connection URI
sequelize
  .authenticate()
  .then(() => {
    console.log('Connection has been established successfully.');
  })
  .catch(err => {
    console.log(name, 'db name');
    console.error('Unable to connect to the database:', err);
  });

//define User model
const user = sequelize.define<User>('Users', {
  username: {
    type: STRING,
    primaryKey: true,
    unique: true,
  },
  starsTotal: INTEGER,
});


//define Friends model
const friends = sequelize.define<Friends>('Friends', {
  username: STRING,
  friendName: STRING,
  status: INTEGER
});


// define Achievments model
const achievements = sequelize.define<Achievements>('Achievements', {
  id: {
    type: INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: STRING,
  badgeUrl: STRING,
  starsThreshold: INTEGER,
});


// define userAchievments model
const userAchievements = sequelize.define<UserAchievements>('userAchievements', {
  status: INTEGER
});
User.belongsToMany(achievements, { through: userAchievements });
achievements.belongsToMany(User, { through: userAchievements });

// // TEMPLATE QUERY TO ADD NEW ACHIEVEMENTS
achievements.findOrCreate({
  where: {
    name: 'u got moves',
    badgeURL: '../assets/livestodance.png',
    starsThreshold: 20,
  }
});
achievements.findOrCreate({
  where: {
    name: 'Dance Master',
    badgeURL: '../assets/discoball.png',
    starsThreshold: 100,
  }
});
achievements.findOrCreate({
  where: {
    name: 'Super Star',
    badgeURL: '../assets/superstar.png',
    starsThreshold: 200,
  }
});
// Achievements.findOrCreate({
//   where: {
//     name: 'Space Cowboy',
//     badgeURL: '../assets/spacecowboy.jpg',
//     starsThreshold: 200,
//   }
// });


// User.sync()
// Friends.sync()
// Achievements.sync({ force: true })
// userAchievements.sync({ force: true })
sequelize.sync({
  force: false, // Drops info in database for testing
});

const _User = user;
export { _User as User };
const _Friends = friends;
export { _Friends as Friends };
const _Achievements = achievements;
export { _Achievements as Achievements };
const _userAchievements = userAchievements;
export { _userAchievements as userAchievements };