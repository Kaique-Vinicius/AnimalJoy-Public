using System.Collections;
using System.Collections.Generic;

namespace AnimalJoyAPI.Models
{
    public class Pagination_Model<T> where T:class
    {
        public int TotalCount { get; set; }
        public int PageSize { get; set; }
        public int CurrentPageNumber { get; set; }
        public IEnumerable<T> Data { get; set; }
    }
}