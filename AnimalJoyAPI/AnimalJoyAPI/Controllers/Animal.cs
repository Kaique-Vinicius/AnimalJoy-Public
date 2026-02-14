using System;
using System.Data;
using System.Data.SqlClient;
using System.Threading.Tasks;
using AnimalJoyAPI.DTOs;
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
    public class Animal : ControllerBase
    {
        private readonly IDbConnection _dbConn;
        private readonly IConfiguration _configuration;

        public Animal(IConfiguration configuration)
        {
            _configuration = configuration;
            _dbConn = new SqlConnection(_configuration.GetConnectionString("AnimalJoy"));
        }

        //ADD Animal to event
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> AddAnimal([FromBody] AnimalDTO animalDto, int eventId)
        {
            IActionResult result = Unauthorized();

            Animal_Table animal = new Animal_Table()
            {
                raceID = animalDto.raceID,
                sizeID = animalDto.sizeID,
                specieID = animalDto.specieID
            };

            try
            {
                int animalId = await _dbConn.InsertAsync(animal);

                if (animalId > 0)
                {
                    Event_has_animals eventHasAnimals = new Event_has_animals()
                    {
                        animalID = animalId,
                        eventID = eventId
                    };

                    int eventHasAnimalsId = await _dbConn.InsertAsync(eventHasAnimals);
                    
                    result = NoContent();
                    
                }

                return result;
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
        
        //GET ANIMAL INFO FROM EVENT
        [HttpGet]
        [AllowAnonymous]
        public async Task<IActionResult> GetAnimals(int eventId)
        {
            string query = @"SELECT Event_has_animals.animalID, Race_Table.RaceName, Species_Table.speciesName, Size_Table.Size
                            FROM Event_has_animals
                            INNER JOIN Animal_Table ON Event_has_animals.animalID = Animal_Table.ID
                            INNER JOIN Race_Table ON Animal_Table.raceID = Race_Table.ID    
                            INNER JOIN Species_Table ON Animal_Table.specieID = Species_Table.ID
                            INNER JOIN Size_Table ON Animal_Table.sizeID = Size_Table.ID
                            WHERE Event_has_animals.eventID = @eventId";

            try
            {
                var result = await _dbConn.QueryAsync(query, new {eventId = eventId});
                
                return Ok(result);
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

        [HttpDelete]
        [Authorize]
        public async Task<IActionResult> DeleteAnimal(int eventId, int animalId)
        {
            string query = @"DELETE 
                            FROM Event_has_animals
                            WHERE Event_has_animals.eventID = @eventId AND Event_has_animals.animalID = @animalId";

            try
            {
                var response = await _dbConn.QueryAsync(query, new {eventId = eventId, animalId = animalId });
                return Ok(response);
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