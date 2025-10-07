import { Model } from 'sequelize';

export class Achievements extends Model {
    declare id: number;
    declare name: string;
    declare badgeUrl: string;
    declare statusThreshold: number;
};
