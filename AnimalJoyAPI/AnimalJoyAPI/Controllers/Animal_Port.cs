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
    [Route("[controller]")]
    public class Animal_Port : ControllerBase
    {
        private readonly IDbConnection _dbConnection;
        private readonly IConfiguration _configuration;

        public Animal_Port(IConfiguration configuration)
        {
            _configuration = configuration;
            _dbConnection = new SqlConnection(_configuration.GetConnectionString("AnimalJoy"));
        }

        // GET
        [HttpGet]
        [AllowAnonymous]
        public async Task<IActionResult> GetAnimalSize()
        {
            try
            {
                var get = await _dbConnection.GetAllAsync<Size_Table>();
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