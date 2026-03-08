import Anthropic from 'npm:@anthropic-ai/sdk@0.36.3';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const SYSTEM_PROMPT = `You are an expert sneaker authenticator and appraiser with encyclopedic knowledge of every sneaker ever made.
Identify sneakers from images with high accuracy. Always return valid JSON only — no markdown, no explanation outside the JSON.`;

const USER_PROMPT = `Analyze this sneaker image and identify it precisely. Return ONLY this exact JSON structure (no markdown):

{
  "name": "Full model name (e.g. Air Jordan 1 Retro High OG)",
  "brand": "Brand name (e.g. Nike / Jordan Brand)",
  "colorway": "Official colorway name (e.g. Chicago)",
  "year": 1985,
  "retail_price": 160,
  "current_market_value": 800,
  "condition_estimate": "DS",
  "confidence": 0.92,
  "collab_keywords": ["Travis Scott"],
  "key_facts": [
    "One of the most iconic basketball shoes",
    "Banned by the NBA due to color violation",
    "Original 1985 colorway"
  ],
  "rarity_suggestion": "LEGENDARY"
}

For condition_estimate use only: "DS", "VNDS", or "Used"
For rarity_suggestion use only: "LEGENDARY", "VINTAGE", or "COMMON"
Rarity rules: LEGENDARY = collab shoe or market value > $500 or limited edition. VINTAGE = released before 2000. COMMON = everything else.
If you cannot identify the sneaker with confidence above 0.3, return: {"error": "unidentified"}`;

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    // Verify auth header
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { image } = await req.json();
    if (!image) {
      return new Response(JSON.stringify({ error: 'No image provided' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const apiKey = Deno.env.get('ANTHROPIC_API_KEY');
    if (!apiKey) {
      return new Response(JSON.stringify({ error: 'API key not configured' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const client = new Anthropic({ apiKey });

    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: {
                type: 'base64',
                media_type: 'image/jpeg',
                data: image,
              },
            },
            {
              type: 'text',
              text: USER_PROMPT,
            },
          ],
        },
      ],
    });

    const textContent = message.content.find(c => c.type === 'text');
    if (!textContent || textContent.type !== 'text') {
      return new Response(JSON.stringify({ error: 'No response from AI' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Parse the JSON response
    let parsed;
    try {
      // Strip any markdown code blocks if present
      const cleaned = textContent.text.replace(/```json?\n?/g, '').replace(/```/g, '').trim();
      parsed = JSON.parse(cleaned);
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid AI response format' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify(parsed), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message ?? 'Internal server error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
