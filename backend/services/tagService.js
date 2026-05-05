const axios = require('axios');

const TAG_OPTIONS = [
  'adventure', 'food', 'nightlife', 'culture', 'budget-friendly',
  'luxury', 'beach', 'mountains', 'museums', 'shopping',
  'party', 'relaxation', 'spiritual', 'history', 'nature',
  'photography', 'nightlife', 'tropical', 'urban', 'romantic'
];

async function generateTags(cityName, country, description) {
  try {
    // If OpenAI key not available, use rule-based tagging
    if (!process.env.OPENAI_API_KEY) {
      return generateTagsRuleBased(cityName, country, description);
    }

    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'user',
            content: `You are a travel categorizer. Given a city name, country, and description, return 3-4 relevant travel tags from this list ONLY: ${TAG_OPTIONS.join(', ')}. 
            
Return ONLY a JSON array like ["tag1", "tag2", "tag3"] with no other text.

City: ${cityName}
Country: ${country}
Description: ${description}`,
          },
        ],
        temperature: 0.3,
        max_tokens: 50,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const content = response.data.choices[0].message.content.trim();
    const tags = JSON.parse(content);
    return Array.isArray(tags) ? tags.filter(t => TAG_OPTIONS.includes(t.toLowerCase())).slice(0, 4) : [];
  } catch (error) {
    console.warn('OpenAI error, falling back to rule-based tagging:', error.message);
    return generateTagsRuleBased(cityName, country, description);
  }
}

function generateTagsRuleBased(cityName, country, description) {
  const text = `${cityName} ${country} ${description}`.toLowerCase();
  const tags = [];

  // Rule-based tagging
  const rules = {
    adventure: /adventure|hiking|trekking|climbing|extreme|safari|water sports/i,
    food: /food|cuisine|restaurant|dining|culinary|taste|gastronomic/i,
    nightlife: /nightlife|club|bar|party|disco|vibrant/i,
    culture: /culture|art|museum|heritage|historic|tradition|festival/i,
    'budget-friendly': /budget|cheap|affordable|inexpensive|backpacker/i,
    luxury: /luxury|premium|elegant|upscale|high-end|resort/i,
    beach: /beach|coast|tropical|island|sand|ocean|sea|coral/i,
    mountains: /mountain|peak|alpine|snow|hiking|valley|scenic|himalaya|andes/i,
    relaxation: /relax|spa|wellness|peaceful|calm|serenity|tranquil|retreat/i,
    spiritual: /spiritual|temple|mosque|church|sacred|meditate|yoga|buddhist|hindu/i,
    romantic: /romantic|couple|honeymoon|sunset|scenic|charming|love|enchant/i,
    photography: /photo|picture|scenic|view|landscape|sunset|sunrise|stunning/i,
    shopping: /shopping|market|mall|boutique|shop|bazaar|store/i,
    urban: /city|metropolis|urban|downtown|skyscraper|modern|contemporary/i,
    nature: /nature|park|green|forest|wildlife|garden|botanical|eco/i,
  };

  for (const [tag, regex] of Object.entries(rules)) {
    if (regex.test(text) && !tags.includes(tag)) {
      tags.push(tag);
    }
  }

  return tags.slice(0, 4);
}

module.exports = { generateTags };
