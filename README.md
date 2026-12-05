# PNG 11th Parliament MP Watchdog

A public transparency watchdog tracking Papua New Guinea's 11th Parliament members. This site compiles corruption records, parliamentary history, and electorate information from open public records.

## Features

- **Full MP Roster**: Complete listing of all 118 seats (96 Open + 22 Provincial), including 5 vacant seats
- **Searchable Table**: Filter by region, province, party, seat type, corruption status, or search by name
- **Detailed Profiles**: Individual pages for each MP with parliamentary history, corruption records, and LLG information
- **Statistics Dashboard**: Visual charts showing seats by region, party distribution, and corruption status
- **Status Legend**: Clear distinction between allegations, tribunal findings, cleared cases, and convictions
- **Mobile-Friendly**: Responsive design for all devices

## Data Sources

All data is compiled from publicly available records:

- Parliament of Papua New Guinea official records
- Ombudsman Commission reports
- Independent Commission Against Corruption (ICAC)
- Leadership Tribunal findings (via Ombudsman Commission and media reporting)
- PacLII court records
- PNGi (Papua New Guinea Institute for National Affairs)
- The National newspaper
- Post-Courier newspaper
- Wikipedia (for corroboration and administrative details)

## Important Notes

- **Allegations vs Findings**: This site distinguishes clearly between allegations (under investigation), Leadership Tribunal findings (proven misconduct), cleared cases, and convictions. An allegation is not the same as a proven finding.
- **Public Records Only**: All information comes from open public records. No confidential or internal sources.
- **Last Updated**: December 2026

## Running Locally

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the site.

## Building for Production

```bash
npm run build
npm start
```

## Technology Stack

- **Next.js 15** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS**
- **Recharts** (for data visualization)

## Data Structure

Data is organized into separate TypeScript modules:

- `data/roster.ts` - Raw MP roster data
- `data/experience.ts` - Parliamentary history and experience
- `data/corruption.ts` - Corruption and misconduct records with sources
- `data/llgs.ts` - Local-Level Government areas by electorate
- `data/notes.ts` - Special notes (vacant seats, etc.)

## Contributing

For corrections or updates, please submit documented public sources. All changes must be verifiable through publicly available records.

## License

This project is open source for public transparency purposes.

## Disclaimer

This site is maintained for public transparency. All information is from open public records. Status labels reflect the actual outcome of each case as reported in those records. The site distinguishes between allegations, findings, and convictions.
