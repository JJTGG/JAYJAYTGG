import type { PartnerRelationshipRecord } from "./types";

export const partners = [
  {
    slug: "exness",
    name: "Exness",

    relationshipKind: "Partner relationship",

    summary:
      "An established partner relationship with a multi-asset brokerage.",

    websiteUrl: "https://www.exness.com/",

    disclosure:
      "This listing discloses a partner relationship. I may receive benefits through the programme. This is not financial advice or a recommendation to trade."
  },
  {
    slug: "tradingview",
    name: "TradingView",

    relationshipKind: "TradingView Partner Program",

    summary:
      "An established relationship under the TradingView Partner Program. TradingView provides charting and market-community tools for traders and investors.",

    websiteUrl: "https://www.tradingview.com/",

    disclosure:
      "This listing discloses a programme relationship. I may receive benefits through the programme. It does not guarantee any market outcome."
  },
  {
    slug: "lbank",
    name: "LBank",

    relationshipKind: "Affiliate relationship",

    summary:
      "An established affiliate relationship with a cryptocurrency exchange.",

    websiteUrl: "https://www.lbank.com/",

    disclosure:
      "This listing discloses an affiliate relationship. It does not constitute a trading recommendation or a claim about investment outcomes."
  },
  {
    slug: "chemicloud",
    name: "ChemiCloud",

    relationshipKind: "Affiliate relationship",

    summary:
      "An established affiliate relationship with a web hosting provider.",

    websiteUrl: "https://chemicloud.com/",

    disclosure:
      "This listing discloses an affiliate relationship. I may earn a commission on qualifying affiliate purchases. Hosting plans, prices, availability, and terms should be checked directly with the provider."
  },
  {
    slug: "domainking",
    name: "DomainKing",

    relationshipKind: "Affiliate relationship",

    summary:
      "An established affiliate relationship.",

    websiteUrl: "https://www.domainking.ng/",

    disclosure:
      "This listing discloses an affiliate relationship. I may earn a commission on qualifying affiliate purchases."
  },
  {
    slug: "monetag",
    name: "Monetag",

    relationshipKind: "Referral programme relationship",

    summary:
      "An established referral-programme relationship with a publisher monetisation and advertising platform.",

    websiteUrl: "https://monetag.com/",

    disclosure:
      "This is a referral-programme relationship, not an affiliate designation. Eligible referrals may generate a referral benefit for the publisher. It is separate from any publisher monetisation activity or earnings."
  },
  {
    slug: "sl8",
    name: "SL8",

    relationshipKind: "Referral programme relationship",

    summary:
      "An established referral-programme relationship.",

    websiteUrl: "https://sl8.online/",

    disclosure:
      "This is a referral-programme relationship. Eligible referrals may generate a referral benefit for the publisher. It does not imply ambassador status or promise a specific visitor reward."
  }
] satisfies PartnerRelationshipRecord[];