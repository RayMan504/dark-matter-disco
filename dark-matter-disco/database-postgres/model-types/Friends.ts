import { Model } from 'sequelize';

export class Friend extends Model {
    declare username: string;
    declare friendName: string;
    declare status: number;
};
