import { guidePath, guideTitle, guideSummary } from './auctionGuide.js';

export const pages = {
  [guidePath]: [guideTitle, guideSummary],
  '/auctions': ['Live Online Auctions in India', 'Browse electronics, vehicles, jewellery and collectibles. Compare starting bids, check closing times and filter by English, Dutch or blind auctions.'],
  '/how-it-works': ['How to Bid in an Online Auction', 'Learn how to verify your account, fund your deposit and collect a winning item. English bids rise, Dutch prices fall and blind bids stay sealed.'],
  '/contact': ['Contact BidKar Support', 'Get help with account verification, auction listings, payments or item handoffs. Include the auction ID when asking about a specific listing.'],
  '/sitemap': ['BidKar Site Directory', 'Find live auctions, the bidding guide, buyer and seller support, and marketplace policies.'],
  '/legal/terms': ['Auction Terms of Service', 'Review buyer and seller responsibilities, deposit rules, winning bids and the process for completing a handoff.'],
  '/legal/privacy': ['Privacy Policy', 'Learn how BidKar handles account information, identity verification and personal data when you bid or sell.'],
  '/legal/tax-info': ['Auction Tax Information', 'Review BidKar’s explanation of GST, TDS and Section 194-O for marketplace transactions in India.'],
  '/legal/it-act': ['IT Act and Grievance Redressal', 'Find the grievance process for reporting marketplace content and raising complaints with BidKar.'],
};
