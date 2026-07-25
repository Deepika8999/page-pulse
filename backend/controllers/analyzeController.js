const { analyzeWebsite } = require("../utils/pageAnalyzer");

const analyzePage = async (req, res) => {
    try {
        const { url } = req.body;

        if (!url) {
            return res.status(400).json({
                error: "Please provide a URL"
            });
        }

        const result = await analyzeWebsite(url);

        res.json(result);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

module.exports = { analyzePage };