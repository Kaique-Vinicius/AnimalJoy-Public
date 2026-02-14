export interface EventInfo{
  eventName: string;
  eventDescription: string;
  eventDate : Date,
  eventDateEnd: Date,
  eventFireStore_imgUrl: string;
  userID: number;
  districtID: number;
  lat: number;
  lon: number;
}
