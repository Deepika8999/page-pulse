const axios = require("axios");
const cheerio = require("cheerio");

async function analyzeWebsite(url) {

    const startTime = Date.now();

    const response = await axios.get(url);

    const responseTime = Date.now() - startTime;

    const $ = cheerio.load(response.data);

    const title = $("title").text();

    const metaDescription =
        $('meta[name="description"]').attr("content") || "Not Found";

    const h1Count = $("h1").length;

    const imagesMissingAlt = $("img:not([alt])").length;

    const bodyText = $("body").text();

    const wordCount = bodyText
        .trim()
        .split(/\s+/)
        .filter(word => word.length > 0).length;

    return {
        status: response.status,
        responseTime: responseTime + " ms",
        title,
        metaDescription,
        h1Count,
        imagesMissingAlt,
        wordCount
    };
}

module.exports = {
    analyzeWebsite
};