import { CorrItem } from "./types";

// Corruption and misconduct records with status, date, summary, and source links
export const CORR: Record<string, CorrItem[]> = {
  "Enga|Kandep": [
    {
      status: "Cleared (charges dismissed); seat vacant",
      date: "2025-2026",
      summary: "ICAC charged him with official corruption linked to PNG Sports Foundation funds (company owned by his wife). Waigani magistrate dismissed all charges June 2026 as insufficient. Separately, National Court June 2025 voided his 2022 Kandep win and ordered a by-election; Supreme Court Feb 2026 dismissed his review bid. Seat vacant pending by-election.",
      sources: [
        "https://www.thenational.com.pg/polye-cleared-of-all-charges/",
        "https://www.postcourier.com.pg/court-ousts-polye-orders-by-election-for-kandep/",
        "https://www.thenational.com.pg/court-dismisses-polyes-bid-kandep-by-election-to-proceed/"
      ]
    }
  ],
  "Peter O'Neill": [
    {
      status: "Cleared (prosecution declined)",
      date: "April 2024",
      summary: "2022 UBS loan Commission of Inquiry found him centrally responsible and recommended prosecution. In April 2024 the Public Prosecutor advised evidence was insufficient to prosecute on alleged false evidence; perjury proceedings closed. No conviction.",
      sources: [
        "https://www.thenational.com.pg/oneill-cleared-of-ubs-allegations/",
        "https://www.postcourier.com.pg/oneills-perjury-case-withdrawn/"
      ]
    }
  ],
  "Bryan Kramer": [
    {
      status: "Leadership Tribunal finding",
      date: "May 2023",
      summary: "Leadership Tribunal found guilty of seven misconduct offences (including DSIP-related matters and scandalising the judiciary). Dismissal recommended; Parliament confirmed dismissal June 2023. National Court interim stay Aug 2024 reinstated him pending judicial review; he continues to sit while contesting removal.",
      sources: [
        "https://www.ombudsman.gov.pg/tribunal-recommends-kramer-to-be-dismissed-from-office/",
        "https://www.thenational.com.pg/kramer-sacked-as-mp/",
        "https://www.nbc.com.pg/post/14383/court-reinstated-madang-open-mp-bryan-kramer"
      ]
    }
  ],
  "West Sepik (Sandaun)|Telefomin": [
    {
      status: "Leadership Tribunal finding",
      date: "reported during his term",
      summary: "Then-MP Solan Mirisim was referred to a Leadership Tribunal on multiple alleged misconduct charges. He was cleared of all but one; he pleaded guilty to giving incorrect birth dates for his wife and children in annual statements and was fined K500. He later died in office (late 2025); seat vacant.",
      sources: [
        "https://www.postcourier.com.pg/mirisim-cleared-of-all-misconduct-charges-except-one/",
        "https://www.thenational.com.pg/mirisim-fined-k500-for-giving-wrong-birth-dates-of-wife-kids/",
        "https://pngicentral.org/reports/worrying-signs-as-mirisim-tribunal-hit-by-failings/"
      ]
    }
  ],
  "Jimmy Maladina": [
    {
      status: "Alleged (criminal charges later dropped)",
      date: "July 2024 - March 2025",
      summary: "Charged in Australia with assault after an alleged domestic dispute; resigned Petroleum ministry July 2024. Charges dropped by Australian prosecutors March 2025. Not a PNG corruption finding; recorded here because it triggered his ministry resignation. Seat status: treat as sitting for Esa'ala Open (Wikipedia's claim that Thomas Opa replaced him in the seat is not corroborated by PMNEC or other official notices).",
      sources: [
        "https://en.wikipedia.org/wiki/Jimmy_Maladina",
        "https://www.pmnec.gov.pg/prime-minister-marape-appoints-five-new-ministers/"
      ]
    }
  ],
  "John Kaupa": [
    {
      status: "Cleared (referral declined)",
      date: "March-June 2026",
      summary: "Ombudsman Commission referred alleged misconduct (misleading statements, undeclared interests, vehicle-allowance claims). Acting Public Prosecutor in June 2026 found evidence insufficient and declined to refer him to a Leadership Tribunal.",
      sources: [
        "https://www.postcourier.com.pg/moresby-north-east-mp-john-kaupa-referred-to-ombudsman-commission-for-alleged-misconduct-in-office/",
        "https://www.thenational.com.pg/prosecutor-clears-kaupa-of-misconduct-allegations/"
      ]
    }
  ]
};
