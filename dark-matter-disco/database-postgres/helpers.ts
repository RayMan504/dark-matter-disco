//require models
import { Users, Friends, Achievements, userAchievements } from './index.js';

// Looks for username, if none are found creates a new entry to save information in database
const storeOrFindUser = (username: string) => {
  return Users.findOrCreate({ 
    where: { username }, 
    defaults: {
      username,
      starsTotal: 0,
      status: 0,
    }     
  });
};



//get user by name. takes username
const getUserByUsername = (username: string) => {
  //return sequelize model query that returns found user
    return Users.findAll({ where: { username } }).then((foundUser) => {
      return foundUser;
    });
}


//get pending friend requests
const getPendingRequests = (username: string) => {
  //find pending requests where friendId matches userId
  return Friends.findAll({ where: { friendName: username, status: 0 }})
    .then(pendingRequests => pendingRequests.map(request => request.username));
}

//get all users
const getAllUsers = () =>{
  return Users.findAll({}).then(users => users);
}

const storeFriendRequest = (username: string, friendName: string) => {
  //store all friend requests in database
  return Friends.findOrCreate({ 
    where: { username, friendName },
    defaults: {
      username,
      friendName,
      status: 0
    }
  }).then((user) => {
    return user
  });
}

// Updates friend status after friend accepts friend request
const updateStatus = (friendName: string, username: string) => {
  Friends.update({status: 1}, { where: {  friendName, username }  })
}

// Adds new friend to database for current user
const acceptFriendRequest = (username: string, friendName: string) => {
  //update status on accepted friend request
  Friends.create({ username, friendName, status: 1});
  Friends.update({status: 1}, { where: { username: friendName, friendName: username}  });

}

//helper for finding friends in database
const getFriends = (username: string) => {
  return Friends.findAll({where : { friendName: username, status: 1}}).then(friends => friends.map(friend => friend));
}

// updates stars for user
const updateStars = (username: string) => {
  return Users.findAll({ where: { username } }).then((user) => {
    const currentStars = user[0].starsTotal;
    return Users.update({ starsTotal: currentStars + 1 }, { where: { username: user[0].username }})
  })
}

// gets Achievement for Users
const getAchievement = () => {
  return Achievements.findAll({}).then(achieve => achieve);
}

// update Achievement in join table
const updateAchievement = (username: string, achievementID: number) => {
  return userAchievements.findOrCreate({ where: { userUsername: username, AchievementId: achievementID, status: 1 } });
}

// get unlocked achievements using join table userAchievements
const unlockedAchievements = (username: string) => {
  return Users.findAll({
    where: {
      username: username
    },
    attributes: ['username'],
    include: [{
      model: Achievements,
      attributes: ['id', 'badgeURL', 'starsThreshold'],
      required: true,
    }],
  });
}


// exporting helper functions
const _updateAchievement = updateAchievement;
export { _updateAchievement as updateAchievement };
const _unlockedAchievements = unlockedAchievements;
export { _unlockedAchievements as unlockedAchievements };
const _getAchievement = getAchievement;
export { _getAchievement as getAchievement };
const _updateStars = updateStars;
export { _updateStars as updateStars };
const _storeFriendRequest = storeFriendRequest;
export { _storeFriendRequest as storeFriendRequest };
const _acceptFriendRequest = acceptFriendRequest;
export { _acceptFriendRequest as acceptFriendRequest };
const _storeOrFindUser = storeOrFindUser;
export { _storeOrFindUser as storeOrFindUser };
const _getUserByUsername = getUserByUsername;
export { _getUserByUsername as getUserByUsername };
const _getPendingRequests = getPendingRequests;
export { _getPendingRequests as getPendingRequests };
const _updateStatus = updateStatus;
export { _updateStatus as updateStatus };
const _getAllUsers = getAllUsers;
export { _getAllUsers as getAllUsers };
const _getFriends = getFriends;
export { _getFriends as getFriends };