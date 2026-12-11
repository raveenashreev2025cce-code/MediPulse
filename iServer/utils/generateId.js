import Counter from '../model/Counter.js';

const generateId = async (prefix, name) => {
    let counter = await Counter.findOne({ name });

    if (!counter) {
        try {
            counter = await Counter.create({
                name,
                sequence: 101
            });
        } catch (error) {
            if (error.code !== 11000) {
                throw error;
            }
        }
    }

    if (counter) {
        if (counter.sequence === 101) {
            return `${prefix}${counter.sequence}`;
        }
    }

    counter = await Counter.findOneAndUpdate(
        { name },
        { $inc: { sequence: 1 } },
        { new: true }
    );

    return `${prefix}${counter.sequence}`;
};

export default generateId;