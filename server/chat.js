const express = require("express");
const router = express.Router();
const COMMON = require("./common.js");

module.exports = () => {
  router.post("/chat", async (req, res) => {
    const { question, sessionId } = req.body;
    let answer = "...";
    try {
    } catch (error) {
      return res.json(COMMON.chat_error_catch(error, sessionId, question));
    }
    return res.json(COMMON.chat_success(sessionId, question, answer));
  });
  return router;
};
