// API Configuration Endpoint
module.exports = (req, res) => {
  const config = {
    googleClientId: process.env.GOOGLE_CLIENT_ID || null,
    hasOpenAI: !!process.env.OPENAI_API_KEY
  };
  
  res.json(config);
};
