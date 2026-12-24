
const getHealth = (req, res) => {
    res.json({
        success: true,
        message: "DRIP API is working!"
    });
};

module.exports = { getHealth };
