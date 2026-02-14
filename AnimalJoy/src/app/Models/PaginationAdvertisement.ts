import {GetAdvertData} from "./GetAdvertInformation";

export interface PaginationAdvertisement{
  totalCount : number;
  pageSize : number;
  currentPageNumber : number;
  data : GetAdvertData
}
