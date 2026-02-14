using System;
using System.Data;
using System.Data.SqlClient;
using System.Threading.Tasks;
using AnimalJoyAPI.Models;
using Dapper;
using Dapper.Contrib.Extensions;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Configuration;

namespace AnimalJoyAPI.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class RaceController:ControllerBase
    {
        private readonly IDbConnection _dbConnection;
        private readonly IConfiguration _configuration;

        public RaceController(IConfiguration configuration)
        {
            _configuration = configuration;
            _dbConnection = new SqlConnection(_configuration.GetConnectionString("AnimalJoy"));
        }
        
        //GET with ID
        [HttpGet]
        [AllowAnonymous]
        public async Task<IActionResult> GetRacesOfCertainSpecie(int id)
        {

            string query = "SELECT * FROM Race_Table WHERE specieID = @id";
            
            try
            {
                var get = await _dbConnection.QueryAsync(query, new {id = id});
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