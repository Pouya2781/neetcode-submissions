class Twitter {
    private _time: number;
    private readonly _following: Map<number, Set<number>>;
    private readonly _tweets: Map<number, Tweet[]>;

    public constructor() {
        this._time = 0;
        this._following = new Map<number, Set<number>>();
        this._tweets = new Map<number, Tweet[]>();
    }

    /**
     * @param {number} userId
     * @param {number} tweetId
     * @return {void}
     */
    public postTweet(userId: number, tweetId: number): void {
        const newTweet: Tweet = {userId, tweetId, time: this._time++};
        if (this._tweets.has(userId)) {
            this._tweets.get(userId).push(newTweet);
            return;
        }

        this._tweets.set(userId, [newTweet]);
    }

    /**
     * @param {number} userId
     * @return {number[]}
     */
    public getNewsFeed(userId: number): number[] {
        return [userId, ...this._following.get(userId) ?? []]
                .flatMap(uid => this._tweets.get(uid) ?? [])
                .sort((tweet1, tweet2) => tweet2.time - tweet1.time)
                .slice(0, 10)
                .map(tweet => tweet.tweetId);
    }

    /**
     * @param {number} followerId
     * @param {number} followeeId
     * @return {void}
     */
    public follow(followerId: number, followeeId: number): void {
        if (this._following.has(followerId)) {
            this._following.get(followerId).add(followeeId);
            return;
        }

        this._following.set(followerId, new Set<number>([followeeId]));
    }

    /**
     * @param {number} followerId
     * @param {number} followeeId
     * @return {void}
     */
    public unfollow(followerId: number, followeeId: number): void {
        this._following.get(followerId)?.delete(followeeId);
    }
}

type Tweet = {
    tweetId: number;
    userId: number;
    time: number;
}