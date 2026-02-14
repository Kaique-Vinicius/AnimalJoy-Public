using System.Data;
using System.Data.SqlClient;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Configuration;

namespace AnimalJoyAPI.Controllers.Commons
{
    [ApiController]
    [Route("[controller]")]
    public class GetData : ControllerBase
    {
        private readonly IDbConnection _dbConn;
        private readonly IConfiguration _configuration;

        public GetData(IConfiguration configuration)
        {
            _configuration = configuration;
            _dbConn = new SqlConnection(_configuration.GetConnectionString("AnimalJoy"));
        }
        
        // GET
        [HttpGet]
        [Authorize]
        public async Task<IActionResult> Index()
        {
            return null;
        }
    }
}