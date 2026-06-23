import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

// High-quality expert static blueprints as a premium fallback if the API Key isn't configured
const FALLBACK_BLUEPRINTS: Record<string, { title: string; intro: string; checklist: string[]; conclusion: string }> = {
  founder: {
    title: "The B2B Founder's High-Velocity Growth blueprint",
    intro: "As a founder in scaling phase, you don't have time for vanity metrics. Here is your hyper-targeted B2B acquisition plan.",
    checklist: [
      "Deploy reverse-IP lookup tracking (like Koala, Leadfeeder, or Albacross) immediately to identify high-intent accounts visiting your pricing page without signing up.",
      "Design an auto-triggered outbound LinkedIn or cold email workflow syncing visiting company domains into hyper-personalized PR sequences.",
      "Convert passive content viewers by mapping key SEO pages directly to an interactive, single-click audit tool rather than standard PDF whitepapers."
    ],
    conclusion: "Every click must be measured. Stop general brand marketing and focus solely on capture-intent performance SEO and targeted account qualification."
  },
  marketer: {
    title: "Marketer's Campaign Optimization & CRO Acceleration Blueprint",
    intro: "To scale campaigns without blowing CAC, you need absolute funnel alignment. Here are your performance optimization levers.",
    checklist: [
      "Set up dynamic landing page headlines that dynamically inherit keywords via UTM params to boost relevance and drive conversion rates up by 15-30%.",
      "De-duplicate CRM records and trigger custom HubSpot lists triggered strictly by cold lead re-engagement triggers (e.g., viewing case study pages).",
      "Run exit-intent overlay modals configured with micro-commitments (e.g., a 2-question quiz) to minimize B2B pricing bounce rates."
    ],
    conclusion: "Maximizing existing traffic is 10x cheaper than buying more clicks. Run structured experiments on high-value landing page nodes every single week."
  },
  decision_maker: {
    title: "Enterprise Funnel & CRM Optimization Architecture",
    intro: "For enterprise and complex sales funnels, real pipeline velocity occurs behind the initial sign-up form. Here is your system setup.",
    checklist: [
      "Deploy custom AI-agent qualifiers in HubSpot/Salesforce to score inbound leads under 3 minutes and route tier-1 executives with automated scheduling links.",
      "Establish deep behavioral funnel funnel-retention loops to target drop-offs at exact trial steps with product-assist tutorials.",
      "Build live Looker Studio or Google Analytics 4 dashboards measuring exactly which acquisition channels generate actual pipeline pipeline pipeline instead of raw clicks."
    ],
    conclusion: "LTV expands when your backend operations are flawless. Connect product triggers to CRM workflows to create a fully autonomous pipeline."
  }
};

export async function POST(req: NextRequest) {
  try {
    const { name, company, role, interests, bottleneck } = await req.json();

    const apiKey = process.env.GEMINI_API_KEY;

    // Check if API Key is placeholder or missing
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      const roleKey = (role as string || "").toLowerCase();
      let selected = FALLBACK_BLUEPRINTS.founder;
      if (roleKey.includes("marketer")) {
        selected = FALLBACK_BLUEPRINTS.marketer;
      } else if (roleKey.includes("decision") || roleKey.includes("director")) {
        selected = FALLBACK_BLUEPRINTS.decision_maker;
      }

      // Add actual user details to fallback content for realistic feel
      const capitalizedName = name ? name.trim() : "Growth Partner";
      const displayCompany = company ? company.trim() : "your B2B business";

      return NextResponse.json({
        success: true,
        source: "expert_fallback",
        tip: {
          title: selected.title.replace("Founder's", `${capitalizedName}'s`).replace("Blueprint", `Strategy for ${displayCompany}`),
          intro: `Hey ${capitalizedName}, based on your major growth roadblock ("${bottleneck || "Inefficient conversion pipelines"}"), the B2B team at Klantroef has mapped out this custom roadmap.`,
          checklist: selected.checklist,
          conclusion: selected.conclusion
        }
      });
    }

    const ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    const prompt = `
      You are the Chief Growth Strategist at "Klantroef", a premier, hyper-confident, results-driven growth marketing agency based in Bengaluru, India. We specialize in B2B & Startup scaling, combining full-funnel CRO, performance marketing, high-intent SEO, CRM integration, and AI-driven funnel optimization.
      
      We are preparing a hyper-focused, premium personalized Growth Brief for a high-priority subscriber.

      SUBSCRIBER CARD:
      - Name: ${name || "Growth partner"}
      - Company: ${company || "Scaling venture"}
      - Role: ${role}
      - Key topics of interest: ${interests ? interests.join(", ") : "Full-funnel marketing, Advanced SEO, AI Agents"}
      - Main Bottleneck to solve: "${bottleneck}"

      Write a high-impact, direct, expert marketing roadmap tailored to their exactly stated bottleneck. Avoid generic business jargon (like "know your customer" or "write great content"). Provide 3 incredibly concrete, highly technical tactical suggestions (e.g., using reverse-IP lookup tools, configuring dynamic keyword inheritance, launching programmatic cold sequences, setting up specific event triggers in GA4, or deploying qualifying AI agents in HubSpot).
      
      Return a STRICT validation-proof JSON object matching this structure:
      {
        "title": "A strong, brief, personalized title for their strategy (e.g. 'Dynamic Inbound Pipeline for [Company]')",
        "intro": "1-2 sentence direct opening addressing them personally by name, written in Klantroef's proud, highly confident, results-seeking tone.",
        "checklist": [
          "TACTIC 1: A highly specific, practical B2B tactic addressing their key bottleneck directly, detailing what to change and what tool or method to use.",
          "TACTIC 2: A concrete full-funnel CRO or SEO optimization to boost brand discoverability.",
          "TACTIC 3: A backend funnel or CRM flow automation (e.g. leveraging HubSpot, active campaign, analytics triggers, or custom AI qualifiers)."
        ],
        "conclusion": "A bold, confident 1-2 sentence closing statement summarizing their biggest competitive advantage if they fix this bottleneck immediately."
      }

      Do not surround the output in markdown codeblocks. Return only raw JSON.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.8
      }
    });

    const textResponse = response.text || "{}";
    const cleanJson = JSON.parse(textResponse.trim());

    return NextResponse.json({
      success: true,
      source: "gemini_api",
      tip: cleanJson
    });

  } catch (error: any) {
    console.error("Personalized strategy generator error:", error);
    return NextResponse.json({
      success: false,
      error: error.message || "An error occurred compiling your growth brief."
    }, { status: 500 });
  }
}
