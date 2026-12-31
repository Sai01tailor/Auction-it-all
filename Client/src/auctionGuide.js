export const guidePath = '/auction-guide';
export const guideTitle = 'Online Auctions in India: Buyer and Seller FAQ';
export const guideSummary = 'Find live auctions on BidKar, compare English, Dutch and sealed bids, and learn what to check before bidding on electronics, vehicles or jewellery.';

export const answers = [
  {
    id: 'live-auctions', question: 'Where can I find live online auctions in India?',
    answer: 'Open the BidKar auction catalogue and search for an item or select a category. Choose Ending Soon to see auctions closest to closing. Open the listing to check its location, condition, bidding format and deadline. Available items change as auctions close.',
    link: '/auctions', label: 'Browse live auctions',
  },
  {
    id: 'formats', question: 'How do English, Dutch and sealed-bid auctions differ?',
    answer: 'In an English auction, bidders raise the price and the highest valid bid at closing wins. In a Dutch auction, the price falls until someone accepts it. In a sealed-bid auction, also called a blind auction, you submit a private offer without seeing competing amounts. On BidKar, the highest valid sealed bid wins.',
    link: '/how-it-works', label: 'Compare the bidding steps',
  },
  {
    id: 'deposit', question: 'How much do I need in my BidKar wallet to bid ₹50,000?',
    answer: 'Under BidKar’s 10% deposit model, a ₹50,000 bid requires ₹5,000 in available wallet funds. If you win at ₹50,000, the remaining item balance is ₹45,000. Check the listing and settlement terms for any additional costs before you bid.',
    link: '/legal/terms', label: 'Read the auction terms',
  },
  {
    id: 'electronics', question: 'What should I check before bidding on a used phone or laptop?',
    answer: 'Match the exact model, storage and memory to the photos. Ask for battery health, repair history and a list of included accessories. For example, two laptops with the same model name can have different processors and very different replacement costs.',
    link: '/auctions?category=electronics', label: 'Browse electronics auctions',
  },
  {
    id: 'vehicles', question: 'How do I compare cars and bikes at auction?',
    answer: 'Compare the model year, variant, odometer reading and service history. Check the pickup location and ask whether you can inspect the vehicle and its documents. Include transport and likely repairs when setting your maximum bid.',
    link: '/auctions?category=vehicles', label: 'Browse vehicle auctions',
  },
  {
    id: 'jewellery', question: 'What details matter in a gold jewellery auction?',
    answer: 'Ask for the stated purity, net metal weight and close-up photos of any markings. Gross weight can include stones and fittings. Check which certificates or invoices come with the piece before comparing bids across listings.',
    link: '/auctions?category=jewellery', label: 'Browse jewellery auctions',
  },
  {
    id: 'collectibles', question: 'How do I evaluate a collectible before bidding?',
    answer: 'Check the maker, edition, dimensions and ownership history. Ask for photos of signatures, serial numbers and any repairs. A restored piece and an untouched example may look similar in a single photo.',
    link: '/auctions?category=antiques', label: 'Browse collectibles auctions',
  },
  {
    id: 'sell', question: 'How do I list an item for auction on BidKar?',
    answer: 'Sign in and open Create Seller Listing. Choose a category and bidding format, add clear photos, describe defects and set the price and auction times. Include the exact model or edition in the title so buyers can find it by name.',
    link: '/seller/create', label: 'Create a seller listing',
  },
];

export const guideSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  url: 'https://bidkar.in' + guidePath,
  name: guideTitle,
  inLanguage: 'en-IN',
  mainEntity: answers.map(({ id, question, answer }) => ({
    '@type': 'Question',
    '@id': 'https://bidkar.in' + guidePath + '#' + id,
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};
