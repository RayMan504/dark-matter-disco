import { Model } from 'sequelize';
import { Achievements } from './Achievements';

export class User extends Model {
    declare username: string;
    declare starsTotal: number;
    declare achievements: Achievements[]
};
