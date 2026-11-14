module.exports = {
    MONGOURI: process.env.MONGOURI || "mongodb://127.0.0.1:27017/sharebite",
    JWT_SECRET: process.env.JWT_SECRET || process.env.JWT_SEC || "sharebitejwtsecretkey2026"
}
