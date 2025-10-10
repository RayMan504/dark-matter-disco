import { Sequelize, STRING, INTEGER } from 'sequelize';
import {Achievement, Friend, User, UserAchievement } from './model-types/index.js';

// sequelize connection
const name = process.env.DB_NAME || 'postgres';
const username = process.env.DB_USERNAME || 'postgres';
const password = process.env.DB_PASSWORD || '';

const sequelize = new Sequelize(name, username, password, {
  host: process.env.DB_HOSTNAME || 'localhost',
  dialect: 'postgres',
});


//define User model
const Users = sequelize.define<User>('Users', {
  username: {
    type: STRING,
    primaryKey: true,
    unique: true,
  },
  starsTotal: INTEGER,
});


//define Friends model
const Friends = sequelize.define<Friend>('Friends', {
  username: {
    type: STRING,
    allowNull: false,
  },
  friendName: {
    type: STRING,
  },
  status: INTEGER
});


// define Achievments model
const Achievements = sequelize.define<Achievement>('Achievements', {
  id: {
    type: INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: STRING,
  },
  badgeUrl: {
    type: STRING,
  },
  starsThreshold: INTEGER,
});


// define userAchievments model
const userAchievements = sequelize.define<UserAchievement>('userAchievements', {
  status: INTEGER,
});

await sequelize.sync({ force: true });

Users.belongsToMany(Achievements, { through: userAchievements });
Achievements.belongsToMany(Users, { through: userAchievements });

//TEMPLATE QUERY TO ADD NEW ACHIEVEMENTS
Achievements.findOrCreate({
  where: {
    name: 'u got moves',
    badgeUrl: '../assets/livestodance.png',
    starsThreshold: 20,
  },
});

Achievements.findOrCreate({
  where: {
    name: 'Dance Master',
    badgeUrl: '../assets/discoball.png',
    starsThreshold: 100,
  }
});

Achievements.findOrCreate({
  where: {
    name: 'Super Star',
    badgeUrl: '../assets/superstar.png',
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



const _Users = Users;
export { _Users as Users };
const _Friends = Friends;
export { _Friends as Friends };
const _Achievements = Achievements;
export { _Achievements as Achievements };
const _userAchievements = userAchievements;
export { _userAchievements as userAchievements };