
const weatherResources = require("../data/weatherResources.json");

const getWeatherResources = (req, res) => {
    res.json({
        success: true,
        count: weatherResources.length,
        data: weatherResources
    });
};

module.exports = { getWeatherResources };
