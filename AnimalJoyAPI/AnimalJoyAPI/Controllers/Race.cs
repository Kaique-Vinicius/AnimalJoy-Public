using System;
using System.Data;
using System.Data.SqlClient;
using System.Threading.Tasks;
using AnimalJoyAPI.Models;
using Dapper.Contrib.Extensions;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Configuration;

namespace AnimalJoyAPI.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class Race
    {
        private readonly IDbConnection _dbConn;
        private readonly IConfiguration _configuration;

        public Race(IConfiguration configuration)
        {
            _configuration = configuration;
            _dbConn = new SqlConnection(_configuration.GetConnectionString("AnimalJoy"));
        }
        
        //GET
        [HttpGet]
        [AllowAnonymous]
        public async Task<IActionResult> Get()
        {
            try
            {
                var get = _dbConn.GetAllAsync<Race_Table>();
                return Ok(get);
            }
            catch (SqlException sqlEx)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, sqlEx.Message);
            }   
        }
    }
}