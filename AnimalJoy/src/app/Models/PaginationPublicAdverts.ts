import {Advertisement} from "./Advertisement";

export interface PaginationPublicAdverts{
  totalCount : number;
  pageSize : number;
  currentPageNumber : number;
  data : Advertisement
}
