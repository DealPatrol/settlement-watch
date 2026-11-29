export type Settlement = {
  slug: string;
  name: string;
  shortName: string;
  defendant: string;
  caseName: string;
  court: string;
  category: string;
  summary: string;
  whoQualifies: string;
  payout: string;
  proofNeeded: string;
  deadline: string; // YYYY-MM-DD
  deadlineNote: string;
  officialUrl: string;
  officialHost: string;
  howToFile: string;
  quizTags: string[];
  lastVerified: string;
  sources: { label: string; url: string }[];
  faqs: { q: string; a: string }[];
};

export const settlements: Settlement[] = [
  {
    slug: "navy-federal-unauthorized-loans",
    name: "Navy Federal Unauthorized Personal Loan Settlement",
    shortName: "Navy Federal loans",
    defendant: "Navy Federal Credit Union",
    caseName: "Stacy Edey et al. v. Navy Federal Credit Union",
    court: "U.S. District Court for the Eastern District of Virginia, No. 2:25-cv-554",
    category: "Banking",
    summary:
      "A proposed settlement for Navy Federal members who disputed certain personal loans as unauthorized between January 2023 and January 2025. Automatic relief includes loan cancellation, credit-reporting deletion requests, and refunds of payments made on the loan. An additional $250 is available if you submit a claim form.",
    whoQualifies:
      "People who, as Navy Federal members between January 1, 2023 and January 31, 2025, were provided a personal loan where: the application was submitted from a device unfamiliar to Navy Federal; loan funds were deposited into the member’s account; the member disputed the loan as fraudulent; Navy Federal denied the claim in whole or in part; and Navy Federal has not recovered the loan funds in full. If you received a mailed or emailed notice, Navy Federal’s records indicate you are a class member.",
    payout:
      "Automatic: the loan is canceled, related credit reporting is requested to be deleted, and payments you made on the loan are refunded to your Navy Federal account. Optional: an additional $250 if you submit a timely claim form.",
    proofNeeded:
      "The Notice ID and PIN printed on the settlement notice you were sent. Submit the claim form from the notice, or file online on the official site.",
    deadline: "2026-11-29",
    deadlineNote: "Claim form must be submitted or postmarked on or before November 29, 2026.",
    officialUrl: "https://www.nfculoansettlement.com/",
    officialHost: "nfculoansettlement.com",
    howToFile:
      "File online at the official site or mail the claim form that came with your notice. Automatic loan cancellation and payment refunds do not require a claim form if you stay in the settlement.",
    quizTags: ["nfcu", "bank", "loan", "fraud"],
    lastVerified: "2026-11-29",
    sources: [
      { label: "Official settlement site", url: "https://www.nfculoansettlement.com/" },
      { label: "Key dates", url: "https://www.nfculoansettlement.com/page/dates" },
      { label: "FAQs", url: "https://www.nfculoansettlement.com/page/faq" },
    ],
    faqs: [
      {
        q: "Do I have to file a claim to get the loan canceled?",
        a: "No. If you are a class member and do not opt out, the settlement provides automatic loan cancellation, credit-reporting relief, and refunds of payments made on the loan. You must file a claim only if you want the additional $250 payment.",
      },
      {
        q: "What if I never got a notice?",
        a: "The official FAQ says a notice means Navy Federal’s records show you are a class member. If you believe you qualify but have no notice, contact the settlement administrator through the official site — do not use a third-party filing service.",
      },
    ],
  },
  {
    slug: "blank-rome-privacy",
    name: "Blank Rome LLP Data Incident Settlement",
    shortName: "Blank Rome privacy",
    defendant: "Blank Rome LLP",
    caseName: "Anthony Santana v. Blank Rome LLP",
    court: "Florida Circuit Court, Broward County, Case No. CACE-26-011862",
    category: "Privacy",
    summary:
      "A settlement of claims about a May 2026 cybersecurity incident at Blank Rome LLP that may have involved private information such as names, addresses, identification numbers, financial account or payment card data, and medical or health-insurance information. Class members who were notified may submit a claim for settlement benefits, including credit monitoring that becomes active after final approval.",
    whoQualifies:
      "Living individuals who were sent notification that their private information may have been impacted in the May 2026 Blank Rome data incident.",
    payout:
      "Settlement class member benefits, including credit-monitoring codes that become active after final settlement approval. Review the official site and your notice for the full list of benefits; this page does not invent a cash amount the administrator has not stated on the homepage.",
    proofNeeded:
      "The Unique ID and PIN from the mailed notice. If you lost the notice, contact the administrator at info@brprivacysettlement.com or 1-877-293-8724.",
    deadline: "2026-11-29",
    deadlineNote: "Claims must be submitted online or postmarked by November 29, 2026.",
    officialUrl: "https://brprivacysettlement.com/",
    officialHost: "brprivacysettlement.com",
    howToFile:
      "Submit a claim online at the official site (you will need your Unique ID and PIN) or mail a claim form so it is postmarked by the deadline.",
    quizTags: ["privacy", "databreach", "lawfirm"],
    lastVerified: "2026-11-29",
    sources: [
      { label: "Official settlement site", url: "https://brprivacysettlement.com/" },
      { label: "Claim portal", url: "https://claim.brprivacysettlement.com/Login" },
    ],
    faqs: [
      {
        q: "What information was involved?",
        a: "According to the official site, some combination of names, addresses, email addresses, telephone numbers, dates of birth, taxpayer identification numbers, driver’s license or state ID numbers, passport or other government ID numbers, financial account numbers, payment card information, medical information, and/or health insurance information.",
      },
      {
        q: "Has Blank Rome admitted wrongdoing?",
        a: "No. The official notice states that the defendant denies all allegations and denies it did anything wrong.",
      },
    ],
  },
  {
    slug: "oregon-tax-foreclosure-surplus",
    name: "Oregon Tax-Foreclosure Surplus Settlement",
    shortName: "Oregon tax foreclosure",
    defendant: "Baker, Columbia, Jackson, and Marion Counties, Oregon",
    caseName: "Gabbert et al. v. Josephine County, et al.; Baker v. Baker County",
    court: "U.S. District Court for the District of Oregon, Nos. 1:23-cv-01434-IM and 2:24-cv-01503-IM",
    category: "Property",
    summary:
      "A settlement over surplus equity or surplus proceeds from tax-foreclosed real property in certain Oregon counties. The suits alleged counties took title and sold or kept properties without returning the amount above unpaid taxes, fees, and costs. Counties deny wrongdoing. Eligible former owners or lienholders (and heirs) who file a valid claim may receive a payment of surplus proceeds.",
    whoQualifies:
      "People (or heirs or successors) who held an ownership interest in, or a valid lien on, real property that was foreclosed for non-payment of real property taxes in Columbia, Jackson, or Marion County between October 23, 2017 and June 7, 2024, or in Baker County between September 7, 2018 and June 7, 2024.",
    payout:
      "A settlement payment of “surplus proceeds” — the difference between the property’s sale price (or real market value) and the unpaid taxes, fees, and related costs — for members who file eligible claims. The amount varies by property.",
    proofNeeded:
      "A completed claim form, plus documentation showing your ownership or lien interest, or your status as an heir or successor, as required on the official claim form.",
    deadline: "2026-11-30",
    deadlineNote:
      "Submit online on or before November 30, 2026, or mail a paper form postmarked on or before November 30, 2026.",
    officialUrl: "https://jacksontaxforeclosure.com/",
    officialHost: "jacksontaxforeclosure.com",
    howToFile:
      "File online on the official settlement website or mail the paper claim form to the claims administrator (Kroll Settlement Administration). Administrator phone: (833) 930-0987.",
    quizTags: ["property", "oregon", "foreclosure", "tax"],
    lastVerified: "2026-11-29",
    sources: [{ label: "Official settlement site", url: "https://jacksontaxforeclosure.com/" }],
    faqs: [
      {
        q: "Which counties are in this settlement?",
        a: "Baker, Columbia, Jackson, and Marion Counties in Oregon. The official site is the only authorized settlement website for this case.",
      },
      {
        q: "What if I do nothing?",
        a: "If you do not timely submit an eligible claim, you will not receive a settlement payment and you will give up the right to bring your own lawsuit about these claims, while still being bound by the court’s decisions.",
      },
    ],
  },
  {
    slug: "apple-siri-apple-intelligence",
    name: "Apple Siri and Apple Intelligence iPhone Settlement",
    shortName: "Apple Intelligence iPhone",
    defendant: "Apple Inc.",
    caseName: "Landsheft, et al. v. Apple Inc.",
    court: "U.S. District Court, Case No. 5:25-cv-02668",
    category: "Consumer",
    summary:
      "A $250 million settlement of claims that certain iPhone 15 Pro and iPhone 16 purchasers expected Siri Apple Intelligence features they allegedly did not receive. Apple denies the allegations and denies any wrongdoing. Class members who file a valid claim may receive about $25 per eligible device, which may be increased up to $95 or decreased depending on the number of valid claims.",
    whoQualifies:
      "Original purchasers who live in the United States and bought an iPhone 15 Pro, iPhone 15 Pro Max, or any iPhone 16 model (including iPhone 16, 16e, 16 Plus, 16 Pro, and 16 Pro Max) in the United States for personal or business use — not for resale — between June 10, 2024 and March 29, 2025.",
    payout:
      "About $25 per eligible device, which may increase pro rata up to a maximum of $95 per device, or decrease pro rata, depending on the total number of valid claims and other deductions from the $250 million fund (notice, administration, taxes, attorneys’ fees, and service awards).",
    proofNeeded:
      "The device serial number (Settings → General → About, the box barcode, or the original receipt), or, if you do not have the serial number, your Apple Account email and the phone number for that iPhone. File a separate claim for each eligible device.",
    deadline: "2026-12-21",
    deadlineNote: "All claims must be submitted online or postmarked by December 21, 2026.",
    officialUrl: "https://www.smartphoneaisettlement.com/",
    officialHost: "smartphoneaisettlement.com",
    howToFile:
      "File online at the official Smartphone AI Settlement site, or mail the claim form to the settlement administrator. Digital payment requires an online claim.",
    quizTags: ["apple", "iphone", "consumer", "tech"],
    lastVerified: "2026-11-29",
    sources: [
      { label: "Official settlement site", url: "https://www.smartphoneaisettlement.com/" },
      {
        label: "Important dates",
        url: "https://www.smartphoneaisettlement.com/important-dates-deadlines/",
      },
    ],
    faqs: [
      {
        q: "Which iPhones are eligible?",
        a: "iPhone 15 Pro, iPhone 15 Pro Max, and all iPhone 16 models (16, 16e, 16 Plus, 16 Pro, and 16 Pro Max), purchased in the United States between June 10, 2024 and March 29, 2025, by the original purchaser, not for resale.",
      },
      {
        q: "Can I file one claim for several phones?",
        a: "No. The official claim form requires a separate form for each eligible device, and one cash payment per eligible device.",
      },
    ],
  },
  {
    slug: "six-flags-knotts-great-america-fees",
    name: "Knott’s Berry Farm and California’s Great America Processing Fee Settlement",
    shortName: "Six Flags / Knott’s fees",
    defendant: "Cedar Fair, L.P., Cedar Fair Management, Inc., and Six Flags Entertainment Corporation",
    caseName: "Isayan v. Cedar Fair L.P.",
    court: "Superior Court of California, County of Los Angeles",
    category: "Consumer",
    summary:
      "A settlement about processing fees charged to Californians who bought non-season tickets to Knott’s Berry Farm and/or Knott’s Soak City on knotts.com, or to California’s Great America on cagreatamerica.com, between June 28, 2020 and July 1, 2024. Six Flags denies liability. Each participating class member is to receive $8: a site credit if you do nothing, or $8 cash if you submit a timely claim.",
    whoQualifies:
      "Californians who, during June 28, 2020 through July 1, 2024, were charged processing fees for purchases of non-season tickets to Knott’s Berry Farm and/or Knott’s Soak City through www.knotts.com, or to California’s Great America through www.cagreatamerica.com.",
    payout:
      "$8.00 per participating class member. If you do nothing, you receive an $8 credit for a future purchase on sixflags.com. If you submit a timely, valid claim, you can receive the $8 as electronic payment or by check.",
    proofNeeded:
      "A timely claim form on the official site if you want cash instead of the automatic $8 credit. Have any ticket confirmation emails or account details that help show your purchase.",
    deadline: "2026-12-22",
    deadlineNote:
      "Claim, opt-out, and objection deadline is December 22, 2026 (or 60 days after a second email attempt, if you received one).",
    officialUrl: "https://www.knottsgreatamericasettlement.com/",
    officialHost: "knottsgreatamericasettlement.com",
    howToFile:
      "If you only want the $8 credit, you can do nothing. To receive cash, submit a claim on the official settlement website by the deadline.",
    quizTags: ["california", "themepark", "tickets", "consumer"],
    lastVerified: "2026-11-29",
    sources: [
      { label: "Official settlement site", url: "https://www.knottsgreatamericasettlement.com/" },
    ],
    faqs: [
      {
        q: "Is this a settlement with Nissan or another park?",
        a: "No. This official site covers processing fees on knotts.com and cagreatamerica.com ticket purchases. It is not a Nissan settlement and is not for season tickets.",
      },
      {
        q: "What happens if I do nothing?",
        a: "You stay in the settlement, give up the released claims about these processing fees, and receive an $8 credit on sixflags.com rather than cash.",
      },
    ],
  },
  {
    slug: "equifax-fcra-coding-issue",
    name: "Equifax Fair Credit Reporting Act Settlement",
    shortName: "Equifax FCRA",
    defendant: "Equifax",
    caseName: "In re Equifax Fair Credit Reporting Act Litigation",
    court: "U.S. District Court for the Northern District of Georgia, No. 1:22-cv-3072-LMM-CCB",
    category: "Credit",
    summary:
      "A $100 million proposed settlement of claims that a coding issue on an Equifax server between March 17 and April 8, 2022 caused some credit scores or credit attributes reported to third parties to differ from what they otherwise would have been. You must submit a claim to be paid. Plaintiffs estimate payments of about $95 to $280, but the official site says the exact amount depends on how many valid claims are filed.",
    whoQualifies:
      "Individuals in the United States for whom Equifax reported to a third party, in connection with a class transaction identified in Equifax’s OMS analysis, a credit score or credit attribute that differed from what it would have been absent the March 17–April 8, 2022 coding issue. If you received an email or mailed notice, Equifax’s records indicate you are a class member.",
    payout:
      "An equal (pro rata) share of the net settlement fund after fees, expenses, and administration costs. Equifax has agreed to pay $100,000,000 into a non-reversionary fund if the settlement becomes final. The official FAQ currently estimates payments at approximately $95 to $280 based on typical claims rates; the actual amount may be higher or lower.",
    proofNeeded:
      "A timely, completed claim form on the official site. If you received a notice, use the information in that notice. You must file a claim to be paid — doing nothing means no payment, but you can still be bound by the settlement if it is approved.",
    deadline: "2026-12-28",
    deadlineNote: "Claim forms must be submitted online or postmarked by December 28, 2026.",
    officialUrl: "https://www.equifaxfaircreditreportingsettlement.com/",
    officialHost: "equifaxfaircreditreportingsettlement.com",
    howToFile:
      "Submit a claim online at the official site, or mail a claim form to Equifax FCRA Litigation, P.O. Box 301132, Los Angeles, CA 90030-1132. Administrator: 1-888-808-1542.",
    quizTags: ["credit", "equifax", "fcra"],
    lastVerified: "2026-11-29",
    sources: [
      {
        label: "Official settlement site",
        url: "https://www.equifaxfaircreditreportingsettlement.com/",
      },
      {
        label: "Official FAQs",
        url: "https://www.equifaxfaircreditreportingsettlement.com/frequently-asked-questions",
      },
    ],
    faqs: [
      {
        q: "How much will I get?",
        a: "The official FAQ says every class member who submits a valid, timely claim will receive an equal share of the money left after court-approved fees and costs. Plaintiffs currently estimate about $95 to $280, but the exact amount is not yet known.",
      },
      {
        q: "What if I do nothing?",
        a: "You will not receive a payment, and if the settlement is approved and becomes final you will still be bound by it and will give up claims against Equifax relating to the coding issue.",
      },
    ],
  },
  {
    slug: "costa-del-mar-florida-sunglasses",
    name: "Costa Del Mar Florida Sunglasses Settlement",
    shortName: "Costa sunglasses (Florida)",
    defendant: "Costa Del Mar, Inc.",
    caseName: "Haney v. Costa Del Mar, Inc.",
    court: "Florida court (see official site and notice for the docket)",
    category: "Consumer",
    summary:
      "A $21.75 million settlement of claims that Costa’s promise to repair sunglasses for a “nominal fee” was misleading, and that repair charges were not nominal. The settlement covers certain Florida purchasers and people charged replacement fees. Repair-class members are to be paid automatically for eligible repairs over $11.95. Purchase-class members must file a claim.",
    whoQualifies:
      "Citizens of Florida who (1) between July 28, 2013 and January 31, 2018 purchased non-prescription, non-promotional Costa sunglasses for personal use (Purchase Class), or (2) were charged a fee by Costa between July 28, 2012 and January 26, 2025 to replace damaged components of such sunglasses purchased on or before January 31, 2018 (Repair Class). If you are in both classes, the official instructions say you may participate only as a Repair Class member and are not eligible to submit a purchase-class claim.",
    payout:
      "A pro rata cash payment from a $21,750,000 settlement fund. $6,375,000 is allocated to the Purchase Class; the remainder, after administration costs and attorneys’ fees, is allocated to the Repair Class. Purchase-class payments are per eligible pair. Repair-class payments are per eligible repair that exceeded $11.95. Amounts depend on how many valid claims and repairs are included.",
    proofNeeded:
      "A timely claim form for Purchase Class members. Supporting documentation may be required for more than five qualifying purchases. Repair Class members do not need to file a claim for eligible repairs.",
    deadline: "2027-01-11",
    deadlineNote: "Purchase-class claims must be filed online or postmarked by January 11, 2027.",
    officialUrl: "https://www.costasunglasslitigation.com/",
    officialHost: "costasunglasslitigation.com",
    howToFile:
      "Purchase Class: file online or mail a claim form from the official site. Repair Class: no claim form is required. Administrator: info@CostaSunglassLitigation.com or 1-833-558-0945.",
    quizTags: ["florida", "consumer", "sunglasses", "warranty"],
    lastVerified: "2026-11-29",
    sources: [
      { label: "Official settlement site", url: "https://www.costasunglasslitigation.com/" },
      {
        label: "Submit a claim",
        url: "https://www.costasunglasslitigation.com/Home/SubmitClaim",
      },
    ],
    faqs: [
      {
        q: "I live outside Florida. Can I claim?",
        a: "The official class definitions cover citizens of the State of Florida only. If you are not a Florida citizen, this settlement does not describe you as a class member.",
      },
      {
        q: "I had a repair and also bought glasses. Can I file both?",
        a: "The official claim instructions say that if you fall into both the Purchase Class and the Repair Class, you may only participate as a Repair Class member and are not eligible to submit a purchase-class claim form.",
      },
    ],
  },
  {
    slug: "buyalerts-tcpa-texts",
    name: "BuyAlerts TCPA and FTSA Text Message Settlement",
    shortName: "BuyAlerts texts",
    defendant: "Live Stream Technology Services, Inc. d/b/a BuyAlerts",
    caseName: "Sandra Reyes, et al. v. Live Stream Technology Services, Inc. d/b/a BuyAlerts",
    court: "Circuit Court of the Eleventh Judicial Circuit, Miami-Dade County, Florida, Case No. 2026-010685-CA-01",
    category: "Robocalls / texts",
    summary:
      "A settlement making up to $3.6 million available to resolve claims that BuyAlerts sent marketing texts after people opted out, or to numbers on the National Do Not Call Registry, between January 1, 2022 and August 7, 2026. BuyAlerts denies wrongdoing. Class members who file a valid claim may receive up to $42.16, which can be reduced if many claims are filed.",
    whoQualifies:
      "People in the United States who, from January 1, 2022 through August 7, 2026, were sent more than one BuyAlerts marketing text within any 12-month period after replying “stop” or a similar opt-out, and/or while their number had been on the National Do Not Call Registry for at least 30 days (see the official FAQ for the exact class definitions, including a Florida FTSA “STOP” class).",
    payout:
      "Up to $42.16 per settlement class member who submits one timely, valid claim. If the fund cannot pay that amount to every approved claimant after fees and costs, payments are reduced pro rata. You may submit only one claim form.",
    proofNeeded:
      "A completed, signed claim form. Have the cell number that received the texts and any opt-out or Do Not Call details you remember.",
    deadline: "2027-02-16",
    deadlineNote:
      "Claim forms must be submitted online or postmarked no later than 11:59 p.m. Eastern on February 16, 2027.",
    officialUrl: "https://buyalertstcpasettlement.com/",
    officialHost: "buyalertstcpasettlement.com",
    howToFile:
      "Submit a claim online or mail a paper form from the official site. Administrator: BuyAlerts TCPA and FTSA Settlement, c/o Kroll Settlement Administration, P.O. Box 225391, New York, NY 10150-5391, or (323) 237-8770.",
    quizTags: ["tcpa", "texts", "dnc", "telemarketing"],
    lastVerified: "2026-11-29",
    sources: [
      { label: "Official settlement site", url: "https://buyalertstcpasettlement.com/" },
      { label: "Official FAQs", url: "https://buyalertstcpasettlement.com/faq" },
    ],
    faqs: [
      {
        q: "How many claims can I file?",
        a: "Only one claim form per person, according to the official site, even if you may fall into more than one settlement class.",
      },
      {
        q: "Is the $42.16 payment guaranteed?",
        a: "No. It is a maximum. The official FAQ says the amount will be reduced uniformly if there is not enough money in the $3.6 million fund after fees, costs, and service awards.",
      },
    ],
  },
  {
    slug: "tec-power-grout",
    name: "TEC Power Grout Settlement",
    shortName: "TEC Power Grout",
    defendant: "H.B. Fuller Company and H.B. Fuller Construction Products Inc.",
    caseName: "Lisa Rouse, et al. v. HB Fuller Company, et al.",
    court: "U.S. District Court for the District of Minnesota, Case No. 0:22-cv-02173",
    category: "Home",
    summary:
      "A $75 million settlement of claims that TEC Power Grout was defectively soft when wet and was misrepresented. The defendants dispute the claims and deny wrongdoing. U.S. homeowners who bought or installed eligible Power Grout can claim reimbursement for purchase costs or 39% of repair costs, up to $75,000 per class member, subject to pro rata reduction if claims exceed the fund.",
    whoQualifies:
      "U.S. homeowners who, from December 1, 2016 to the present, purchased or installed TEC Power Grout manufactured on or before December 2, 2024. Subclass One covers homeowners who had that grout installed between December 1, 2016 and June 10, 2026, replaced it or paid to repair damage they contend it caused, and are seeking those repair costs. Subclass Two covers homeowners who own a home where such grout was installed in that period, or who purchased it in that period.",
    payout:
      "Choose one path: (1) Subclass One, or Subclass Two with existing damage, may claim 39% of repair costs up to $75,000 per class member; or (2) Subclass Two purchase-only claims: the first two bags reimbursed at 100% of purchase cost, and additional bags at 75% of what you paid, up to $250. Payments may be reduced pro rata if the total of valid claims requires it. Eligible products are TEC Power Grout in any color or package size, manufactured on or before December 2, 2024.",
    proofNeeded:
      "A claim form with documentation. A Unique ID from a postcard notice helps but is not required to file online. Have receipts, proof of purchase or installation, and repair invoices if you are claiming repair costs. Online filing cannot be saved mid-way, so gather documents first.",
    deadline: "2027-04-29",
    deadlineNote: "Claim forms must be submitted online or postmarked no later than April 29, 2027.",
    officialUrl: "https://www.powergroutsettlement.com/",
    officialHost: "powergroutsettlement.com",
    howToFile:
      "File online at the official site or mail the claim form to Rouse v. HB Fuller Class Administrator, P.O. Box 3809, Portland, OR 97208-3809. Administrator: 1-877-207-8762.",
    quizTags: ["home", "grout", "repair", "homeowner"],
    lastVerified: "2026-11-29",
    sources: [
      { label: "Official settlement site", url: "https://www.powergroutsettlement.com/" },
      { label: "Submit a claim", url: "https://www.powergroutsettlement.com/Home/SubmitClaim" },
    ],
    faqs: [
      {
        q: "Which Power Grout is covered?",
        a: "TEC Power Grout of any color or package size manufactured on or before December 2, 2024, purchased or installed from December 1, 2016 to the present, as described in the official class definitions.",
      },
      {
        q: "Can I claim both full repair costs and bag reimbursement?",
        a: "The official site describes filing a claim for one of the listed cash-payment options, not stacking all of them. Read the official claim form before you choose a remedy.",
      },
    ],
  },
  {
    slug: "weed-killer-non-hodgkin-lymphoma",
    name: "Weed Killer Non-Hodgkin Lymphoma Class Settlement",
    shortName: "Weed killer / NHL",
    defendant: "See the official settlement site for the defendants named in the approved agreement",
    caseName: "Weed Killer Class Settlement (court-approved class settlement)",
    court: "See the official site for the court and case caption",
    category: "Health",
    summary:
      "A court-approved class settlement for people with Non-Hodgkin Lymphoma claims related to weed killer. The court entered a final order and judgment on November 20, 2026. Subclass 1 members (diagnosed on or before March 4, 2026) must register by May 19, 2027. Online claim forms for Quick-Pay and program awards were scheduled to open on December 7, 2026. This is not medical or legal advice.",
    whoQualifies:
      "Settlement class members described on the official site. Subclass 1: class members diagnosed with Non-Hodgkin Lymphoma on or before March 4, 2026, who must register to be eligible for an award. Subclass 2: class members diagnosed after March 4, 2026, or who have not been diagnosed with NHL. Review the official site for the full class definition and any exclusions.",
    payout:
      "Awards under the settlement’s claims program, including Quick-Pay awards and program awards, as described in the court-approved Claims Evaluation Methodology and claim forms on the official site. Amounts depend on the program rules, documentation, and timing. Settlement Watch does not estimate a dollar figure the official homepage does not state as a flat payment.",
    proofNeeded:
      "Registration (Subclass 1) and a claim package with medical and other supporting records required by the official claim forms. Class members and their lawyers request portal access on the official site. Do not send medical records to Settlement Watch.",
    deadline: "2027-05-19",
    deadlineNote:
      "Subclass 1 registration deadline is May 19, 2027. Online claim-form submission was scheduled to open December 7, 2026. The Subclass 1 claim-package deadline is 180 days after the settlement’s Effective Date (to be determined). Check the official site for updates.",
    officialUrl: "https://www.weedkillerclass.com/",
    officialHost: "weedkillerclass.com",
    howToFile:
      "Request portal access on the official site, register if you are in Subclass 1, and submit claim forms there when the claims program is open. Do not file through Settlement Watch.",
    quizTags: ["health", "nhl", "weedkiller", "injury"],
    lastVerified: "2026-11-29",
    sources: [{ label: "Official settlement site", url: "https://www.weedkillerclass.com/" }],
    faqs: [
      {
        q: "When can I submit a claim form?",
        a: "The official site said online submission for Quick-Pay and program claim forms would be available on December 7, 2026. Subclass 1 members must still register by May 19, 2027. Confirm current dates on the official site before you rely on them.",
      },
      {
        q: "Should I send my medical records here?",
        a: "No. Settlement Watch is not the claims administrator and is not affiliated with this settlement. Use only the official portal at weedkillerclass.com.",
      },
    ],
  },
];

export function getSettlement(slug: string) {
  return settlements.find((s) => s.slug === slug);
}

export function parseDeadline(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d, 23, 59, 59));
}

export function daysUntil(iso: string, now = new Date()) {
  const end = parseDeadline(iso);
  return Math.ceil((end.getTime() - now.getTime()) / 86_400_000);
}

export function isOpen(iso: string, now = new Date()) {
  return daysUntil(iso, now) >= 0;
}

export function formatDeadline(iso: string) {
  return parseDeadline(iso).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function openSettlements(now = new Date()) {
  return [...settlements]
    .filter((s) => isOpen(s.deadline, now))
    .sort((a, b) => a.deadline.localeCompare(b.deadline));
}

export function closedSettlements(now = new Date()) {
  return [...settlements]
    .filter((s) => !isOpen(s.deadline, now))
    .sort((a, b) => b.deadline.localeCompare(a.deadline));
}

export const quizQuestions = [
  {
    id: "iphone",
    tag: "apple",
    prompt:
      "Did you originally buy an iPhone 15 Pro, 15 Pro Max, or any iPhone 16 model in the U.S. between June 10, 2024 and March 29, 2025 (not for resale)?",
  },
  {
    id: "equifax",
    tag: "equifax",
    prompt:
      "Did you receive a notice, or do you believe Equifax reported a wrong credit score or attribute about you to a lender between March 17 and April 8, 2022?",
  },
  {
    id: "california-tickets",
    tag: "themepark",
    prompt:
      "Are you a Californian who bought non-season tickets to Knott’s Berry Farm, Knott’s Soak City, or California’s Great America online between June 28, 2020 and July 1, 2024?",
  },
  {
    id: "florida-costa",
    tag: "sunglasses",
    prompt:
      "Are you a Florida citizen who bought non-prescription Costa sunglasses between July 28, 2013 and January 31, 2018, or paid Costa a repair/replacement fee on those glasses?",
  },
  {
    id: "texts",
    tag: "tcpa",
    prompt:
      "Between 2022 and August 2026, did you get repeated marketing texts from BuyAlerts after you texted STOP, or while your number was on the National Do Not Call Registry?",
  },
  {
    id: "grout",
    tag: "grout",
    prompt:
      "Are you a U.S. homeowner who bought or installed TEC Power Grout (manufactured on or before December 2, 2024) at any time since December 2016?",
  },
  {
    id: "nfcu",
    tag: "nfcu",
    prompt:
      "Are you a Navy Federal member who disputed an unauthorized personal loan from 2023–2025, or did you get a notice about the Navy Federal loan settlement?",
  },
  {
    id: "oregon",
    tag: "oregon",
    prompt:
      "Did you (or someone you inherited from) own or hold a lien on property tax-foreclosed in Baker, Columbia, Jackson, or Marion County, Oregon in the years covered by that settlement?",
  },
  {
    id: "privacy",
    tag: "databreach",
    prompt:
      "Did you receive a notice that your information may have been involved in the May 2026 Blank Rome LLP data incident?",
  },
  {
    id: "nhl",
    tag: "nhl",
    prompt:
      "Have you been diagnosed with Non-Hodgkin Lymphoma and do you believe it may be connected to weed-killer exposure? (This is not medical advice.)",
  },
] as const;

export function matchesForAnswers(answers: Record<string, boolean>) {
  const tags = new Set<string>(
    quizQuestions.filter((q) => answers[q.id]).map((q) => q.tag),
  );
  return settlements.filter((s) => s.quizTags.some((t) => tags.has(t)));
}
