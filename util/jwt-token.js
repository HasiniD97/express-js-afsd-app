var jwt = require("jsonwebtoken");

const generateToken = (payload) => {
  const token = jwt.sign(payload, "key1");
  return token;
};

const verifyToken = (token) => {
  try {
    const payload = jwt.verify(token, "key1");
    return payload;
  } catch (error) {
    console.log(error);
    return null;
  }
};

module.exports = { generateToken, verifyToken };
