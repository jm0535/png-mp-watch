export type CorrItem = {
  status: string;
  date: string;
  summary: string;
  sources: string[];
};

export type Mp = {
  name: string;
  party: string;
  seatType: string;
  region: string;
  province: string;
  electorate: string;
  corrStatus: string;
  vacant: boolean;
  key: string;
  experience: string;
  corruption: CorrItem[];
  note: string;
  llgs: string;
};
