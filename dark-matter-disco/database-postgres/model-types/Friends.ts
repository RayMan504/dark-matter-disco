import { Model } from 'sequelize';

export class Friends extends Model {
    declare username: string;
    declare friendName: string;
    declare status: number;
};
