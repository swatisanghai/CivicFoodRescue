
const chatWithAI = async (req, res) => {
  try {
    const { messages } = req.body

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a message.',
      })
    }

    // Keep only valid user and assistant messages.
    const conversation = messages
      .filter(
        (item) =>
          item &&
          ['user', 'assistant'].includes(item.role) &&
          typeof item.content === 'string' &&
          item.content.trim()
      )
      .slice(-12)
      .map((item) => ({
        role: item.role,
        content: item.content.trim(),
      }))

    if (
      conversation.length === 0 ||
      conversation[conversation.length - 1].role !== 'user'
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please send a valid message.',
      })
    }

    const response = await fetch('http://localhost:11434/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gemma3:4b',
        messages: [
          {
            role: 'system',
            content: `You are GreenLink, the friendly AI assistant for CivicFoodRescue.

Help users with:
- Food donations and donation descriptions.
- Food rescue and reducing food waste.
- Donor, recipient and volunteer workflows.
- Pickup coordination and community support.
- General questions related to the platform.

Give practical, accurate and easy-to-understand answers.

Use clear headings and simple bullet points when helpful. Format responses using normal Markdown. Never add backslashes before Markdown symbols or output escaped formatting characters.

Remember the conversation and use previous messages to understand follow-up questions.

Do not claim to verify food safety or guarantee that food is safe to consume. Be clear when users should consult appropriate food safety guidance.`,
          },
          ...conversation,
        ],
        stream: false,
      }),
    })

    if (!response.ok) {
      throw new Error(`Ollama returned status ${response.status}`)
    }

    const data = await response.json()

    return res.status(200).json({
      success: true,
      reply: data.message.content,
    })
  } catch (error) {
    console.error('GreenLink AI error:', error.message)

    return res.status(503).json({
      success: false,
      message:
        'GreenLink is temporarily unavailable. Please check that Ollama is running.',
    })
  }
}

module.exports = {
  chatWithAI,
}
