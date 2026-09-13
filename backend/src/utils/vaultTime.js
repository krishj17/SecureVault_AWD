/*
    Minutes: interval * 60 * 1000
    Days: interval * 24 * 60 * 60 *1000
*/

export const getNextCheckAt = (interval) => {
    const now = new Date();

    return new Date(
        now.getTime() + Number(interval) * 60 * 1000
    );
};

export const getGracePeriodEndsAt = (gracePeriod) => {
    const now = new Date();

    return new Date(
        now.getTime() + Number(gracePeriod) * 60 * 1000
    );
};