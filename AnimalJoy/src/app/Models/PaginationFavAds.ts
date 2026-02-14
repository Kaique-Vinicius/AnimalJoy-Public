import {Advertisement} from "./Advertisement";
import {GetEventData} from "./GetEventData";

export interface PaginationFavAds{
  totalCount : number;
  pageSize : number;
  currentPageNumber : number;
  data : Advertisement
}

export interface PaginationFavEvents{
  totalCount : number;
  pageSize : number;
  currentPageNumber : number;
  data : GetEventData
}
