using AnimalJoyAPI.DTOs;
using AnimalJoyAPI.Models;
using Dapper.Contrib.Extensions;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Threading.Tasks;
using Dapper;

namespace AnimalJoyAPI.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class User : ControllerBase
    {
        private readonly IDbConnection _dbConn;
        private readonly IConfiguration _configuration;

        public User(IConfiguration configuration)
        {
            _configuration = configuration;
            _dbConn = new SqlConnection(_configuration.GetConnectionString("AnimalJoy"));
        }

        
        // POST: Register/Create
        [HttpPost]
        [AllowAnonymous]
        public async Task<IActionResult> CreateUser([FromBody] User_DTO userDto)
        {
            IActionResult result = Unauthorized();

            User_Table user = new User_Table
            {
                userName = userDto.Name,
                userFirebase_UID = userDto.FirebaseUid,
                userEmail = userDto.Email
            };

            try
            {
                long id = await _dbConn.InsertAsync(user);

                if (id > 0)
                {
                    result = NoContent(); 
                }

                return result;
            }
            catch(SqlException sqlEx)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, sqlEx.Message);
            }
            catch (Exception ex)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, ex.Message);
            }
        }
        
        //Get
        [HttpGet]
        [Authorize]
        public async Task<IActionResult> GetUserInfo()
        {
            var userUid = User.Claims.FirstOrDefault(x => x.Type == "user_id")?.Value;
            string query =
                "SELECT ID, userName, userEmail, userPhoneNumber, userImgUrl, userFirebase_UID FROM User_Table Where userFirebase_UID = @uid";
            try
            {
                var response = await _dbConn.QueryAsync(query, new {uid = userUid});
                return Ok(response.FirstOrDefault());
            }
            catch(SqlException sqlEx)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, sqlEx.Message);
            }
            catch (Exception ex)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, ex.Message);
            }
        }
        
        //Put
        [HttpPut("{id}")]
        [Authorize]
        public async Task<IActionResult> UpdateUserInfo([FromBody]UpdateUserDTO updateUserDto, int id)
        {
            IActionResult response = Unauthorized();

            var userData = await _dbConn.GetAsync<User_Table>(id);
            
            User_Table user = new User_Table()
            {
                ID = id,
                userFirebase_UID = userData.userFirebase_UID,
                userName = updateUserDto.Name,
                userEmail = updateUserDto.Email,
                userPhoneNumber = updateUserDto.PhoneNumber,
                userImgUrl = updateUserDto.ImgUrl
            };
            
            try
            {
                bool wasUpdated = await _dbConn.UpdateAsync<User_Table>(user);

                if (wasUpdated)
                {
                    response = NoContent();
                }
                
                return response;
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
