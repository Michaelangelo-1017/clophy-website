/** Google reviews on the home page, in the order they appear. All are 5 stars. */

export type Testimonial = {
  id: string;
  /** The person's own words. A blank line starts a new paragraph. */
  body: string;
  name: string;
  company: string;
};

export const GOOGLE_REVIEWS_LINK =
  "https://www.google.com/search?sca_esv=37d9874a1f73b5fd&hl=en-GB&authuser=0&sxsrf=APpeQnsDsFELHpybMN4yCkmal_tJigtpfA:1784792903930&si=APenkKm7iecQ4G6P-TsbSMFKIQtv3EFIqRAFw-i8uEbk55Z-_4oR0GjyqUrg28SSA2JULyhvjLImQW6EAzO8XHjkURnQVcxYQlXlYgzhfkO2o9PcCZQVr43kmiH5dAU1V8Aa3bUuvyfP&q=Clophy+Reviews&sa=X&ved=2ahUKEwiH6qTYp-iVAxW2T0EAHbG0IrsQ0bkNegQIJhAF&biw=1920&bih=992&dpr=2";

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "chaz",
    body: "Before connecting with Michelangelo at CLOPHY, I didn’t realize just how much time and energy I was wasting.\n\nImportant documents were scattered throughout Google Docs and Drive. Emails were difficult to keep organized, and my team and I were handling repetitive tasks manually, making sure NDAs and other critical information reached the right people at the right time.\n\nMichelangelo streamlined and automated the entire process. He saved me countless hours, eliminated a tremendous amount of frustration, and significantly reduced my mental workload.\n\nHe handled everything seamlessly and professionally, and I highly recommend Michelangelo to anyone looking to simplify their operations, eliminate repetitive work, and get more from AI.",
    name: "Chaz Horn",
    company: "Mastery of B2B Sales LLC",
  },
  {
    id: "kim",
    body: "Michael and I was working on my user funnels. Instead of only asking questions, he ran the whole flow himself, pinpointed where it was breaking down, and then shared his own working automation so I could fix it the same day.\n\nHe is a strong communicator and a genuine go-giver. He gives real value before anyone asks him for it.\n\nIf you want someone who finds the real problem fast and helps you close it, talk to Michael.",
    name: "Kim Wong",
    company: "AI Engineer & Founder",
  },
  {
    id: "seyi",
    body: "Thanks for your service. You gave my business that professional touch. I will recommend this to business owners 👌",
    name: "Seyi Soetan",
    company: "Komiklean Multiservices",
  },
  {
    id: "gina",
    body: "If you’re considering automating your LinkedIn posting, I highly recommend working with Michaelangelo. He was incredibly attentive to every detail, guided me through the entire process with patience and clarity. The experience was smooth from start to finish, and the final result has made a real impact. It was a pleasure working with someone who genuinely cares about delivering quality and achieving the best possible outcome.",
    name: "Gina-Cristina Năstasă",
    company: "Cabinet Individual de Psihologie",
  },
];
