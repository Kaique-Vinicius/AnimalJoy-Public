import {GetEventData} from "./GetEventData";

export interface PaginationEvent{
  totalCount : number;
  pageSize : number;
  currentPageNumber : number;
  data : GetEventData[]
}
