const jwt = require('jsonwebtoken');
const createToken = (user, expiresIn) => {
    const token = jwt.sign({ id : user._id }, process.env?.JWT_SECRET, { expiresIn });
    return token;
}

module.exports = {
    createToken
}