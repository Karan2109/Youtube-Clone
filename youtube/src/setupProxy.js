const http = require("http");

module.exports = function (app) {
  app.get("/api/youtube-suggest", (req, res) => {
    const requestUrl = req.originalUrl || req.url || "";
    const queryIndex = requestUrl.indexOf("?");
    const query = queryIndex >= 0 ? requestUrl.slice(queryIndex) : "";
    const targetUrl =
      "http://suggestqueries.google.com/complete/search" + query;

    http
      .get(targetUrl, (proxyRes) => {
        res.statusCode = proxyRes.statusCode || 502;
        res.setHeader(
          "Content-Type",
          proxyRes.headers["content-type"] || "application/json; charset=UTF-8"
        );
        proxyRes.pipe(res);
      })
      .on("error", () => {
        res.statusCode = 502;
        res.setHeader("Content-Type", "application/json; charset=UTF-8");
        res.end(JSON.stringify({ error: "Failed to fetch search suggestions" }));
      });
  });
};
