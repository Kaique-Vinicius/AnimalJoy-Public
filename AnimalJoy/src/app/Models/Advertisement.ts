export interface Advertisement{
  adTitle: string;
  adDescription: string;
  adPrice: number;
  ad_FireStore_imgUrl: string;
  isForAdoption: boolean;
  isMissing: boolean;
  districtID: number;
  userID: number;
  lat: number;
  lon: number;
  specieID: number;
  raceID: number;
  sizeID: number;
}
