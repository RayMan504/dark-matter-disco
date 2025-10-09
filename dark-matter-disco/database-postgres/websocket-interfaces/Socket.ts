export interface SocketIdsHash<T> {
    [key: string]: T;
};

export interface Party {
    partyName: string;
    private: boolean;
};

export interface PartiesHash<Party> {
    [key: string]: Party;
}