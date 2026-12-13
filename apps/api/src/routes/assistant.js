const express = require("express");
const { isRagEnabled, answerFromApprovedKnowledge } = require("../services/ragAssistant");

const router = express.Router();

router.post("/assistant/query", (req, res) => {
  const question = String(req.body?.question || "").trim();
  if (!question) {
    return res.status(400).json({ error: "Please provide a question." });
  }

  if (!isRagEnabled()) {
    return res.status(503).json({
      enabled: false,
      error: "Citation-backed RAG assistant is disabled (RAG_ENABLED is not true)."
    });
  }

  const result = answerFromApprovedKnowledge(question);
  return res.status(200).json(result);
});

module.exports = router;