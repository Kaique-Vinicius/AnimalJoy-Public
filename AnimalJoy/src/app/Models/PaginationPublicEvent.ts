import {GetEventData} from "./GetEventData";

export interface PaginationPublicEvent{
  totalCount : number;
  pageSize : number;
  currentPageNumber : number;
  data : GetEventData
}
