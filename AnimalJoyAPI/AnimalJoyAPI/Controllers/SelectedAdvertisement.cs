using System;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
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
    public class SelectedAdvertisement : ControllerBase
    {
        private readonly IDbConnection _dbConnection;
        private readonly IConfiguration _configuration;

        public SelectedAdvertisement(IConfiguration configuration)
        {
            _configuration = configuration;
            _dbConnection = new SqlConnection(_configuration.GetConnectionString("AnimalJoy"));
        }

        // GET
        [HttpGet]
        [Route("getselectedadvertisement/{advertisementId}")]
        [AllowAnonymous]
        public async Task<IActionResult> GetSelectedAdvertisement(int advertisementId)
        {
            try
            {

                var query =
                    @"SELECT AdTable.adTitle, AdTable.adDescription, AdTable.adPrice, AdTable.ad_FireStore_imgUrl,
                            AdTable.isForAdoption, AdTable.isMissing, AdTable.userID, AdTable.districtID, 
                            Map_Location.Latitude, Map_Location.Longitude, AdTable.SpecieID, AdTable.RaceID,
                            AdTable.SizeID, District_Table.districtName, Species_Table.speciesName, 
                            Race_Table.RaceName, Size_Table.Size, User_Table.userName, 
                            User_Table.userImgUrl, User_Table.userEmail, User_Table.userPhoneNumber
                            FROM AdTable
                            INNER JOIN Map_Location ON AdTable.mapID = Map_Location.ID
                            INNER JOIN District_Table ON AdTable.districtID = District_Table.ID
                            INNER JOIN Species_Table ON AdTable.SpecieID = Species_Table.ID
                            INNER JOIN Race_Table ON AdTable.RaceID = Race_Table.ID
                            INNER JOIN Size_Table ON AdTable.SizeID = Size_Table.ID
                            INNER JOIN User_Table ON AdTable.userID = User_Table.ID
                            WHERE AdTable.ID = @advertisementId";

                var get = await _dbConnection.QueryAsync(query, new {advertisementId = advertisementId});
                return Ok(get.FirstOrDefault());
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