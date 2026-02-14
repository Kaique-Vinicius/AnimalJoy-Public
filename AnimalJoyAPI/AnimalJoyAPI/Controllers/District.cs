using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Threading.Tasks;
using AnimalJoyAPI.Models;
using Dapper.Contrib.Extensions;
using Microsoft.AspNetCore.Authorization;

namespace AnimalJoyAPI.Controllers
{

    [ApiController]
    [Route("[controller]")]
    public class District : ControllerBase
    {

        private readonly IDbConnection _dbConn;
        private readonly IConfiguration _configuration;

        public District(IConfiguration configuration)
        {
            _configuration = configuration;
            _dbConn = new SqlConnection(_configuration.GetConnectionString("AnimalJoy"));
        }

        // GET: District
        [HttpGet]
        [AllowAnonymous]
        public async Task<IActionResult> GetDistricts()
        {
            try
            {
                var get = await _dbConn.GetAllAsync<District_Table>();
                return Ok(get);
            }
            catch (SqlException sqlEx)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, sqlEx.Message);
            }
            catch (Exception ex)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, ex.Message);
            }
        }
    }
}
