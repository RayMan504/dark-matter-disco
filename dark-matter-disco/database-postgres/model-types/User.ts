import { Model } from 'sequelize';
import { Achievement } from './Achievements.js';

export class User extends Model {
    declare username: string;
    declare starsTotal: number;
    declare achievements: Achievement[];
};
