// API Generate Endpoint
module.exports = async (req, res) => {
  try {
    const { prompt, style } = req.body;
    
    // Check if OpenAI API key is configured
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        error: 'OpenAI API key not configured',
        fallback: true
      });
    }
    
    // Call OpenAI Images API
    const response = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'dall-e-3',
        prompt: prompt,
        n: 1,
        size: '1024x1024'
      })
    });
    
    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.statusText}`);
    }
    
    const data = await response.json();
    res.json({ image: data.data[0].url });
    
  } catch (error) {
    console.error('Generate API error:', error);
    res.status(500).json({
      error: 'Failed to generate image',
      message: error.message
    });
  }
};
