using System;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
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
    public class Advertisements : ControllerBase
    {
        private readonly IDbConnection _dbConn;
        private readonly IConfiguration _configuration;

        public Advertisements(IConfiguration configuration)
        {
            _configuration = configuration;
            _dbConn = new SqlConnection(_configuration.GetConnectionString("AnimalJoy"));
        }
        
        //POST Advertisement class
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> PostAdvertisement([FromBody] AdvertisementDTO adDto)
        {
            IActionResult result = Unauthorized();

            Map_Table map = new Map_Table()
            {
                Longitude = adDto.lon,
                Latitude = adDto.lat
            };

            try
            {
                int mapId = await _dbConn.InsertAsync(map);

                if (mapId > 0)
                {
                    Ad_Table advertisement = new Ad_Table()
                    {
                        adTitle = adDto.adTitle,
                        adDescription = adDto.adDescription,
                        adPrice = adDto.adPrice,
                        ad_FireStore_imgUrl = adDto.ad_FireStore_imgUrl,
                        isForAdoption = adDto.isForAdoption,
                        isMissing = adDto.isMissing,
                        districtID = adDto.districtID,
                        userID = adDto.userID,
                        mapID = mapId,
                        SpecieID = adDto.SpecieID,
                        RaceID = adDto.RaceID, 
                        SizeID = adDto.SizeID
                    };

                    long advertisementId = await _dbConn.InsertAsync(advertisement);

                    if (advertisementId > 0)
                    {
                        result = NoContent();
                    }
                    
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

        // GET AD USER
        [HttpGet]
        [Route("getUserAdvertisements")]
        [Authorize]
        public async Task<IActionResult> GetUserAdvertisements(int currentPage)
        {
            int pageSize = 5;

            int skip = (currentPage - 1) * pageSize;
            
            var userUid = User.Claims.FirstOrDefault(x => x.Type == "user_id")?.Value;
            
            string query = @"SELECT AdTable.ID, AdTable.adTitle, AdTable.adDescription,
                        AdTable.adPrice, AdTable.ad_FireStore_imgUrl, AdTable.isForAdoption, 
                        AdTable.isMissing, AdTable.districtID,  District_Table.districtName
                        FROM AdTable 
                        INNER JOIN User_Table ON AdTable.userID = User_Table.ID
                        INNER JOIN District_Table ON AdTable.districtID = District_Table.ID
                        WHERE User_Table.userFirebase_UID = @uid
                        ORDER BY AdTable.adTitle
                        OFFSET @Skip ROWS FETCH NEXT @Take ROWS ONLY";

            string count = @"SELECT COUNT(*)
                            FROM AdTable
                            INNER JOIN User_Table ON AdTable.userID = User_Table.ID
                            WHERE User_Table.userFirebase_UID = @uid";
            
            try
            {
                var reader = await _dbConn.QueryAsync<GetUserAdvertisementsDto>(query, new {uid = userUid, Skip = skip, Take = pageSize });

                int totalCount = _dbConn.QueryAsync<int>(count, new {uid = userUid}).Result.FirstOrDefault();

                Pagination_Model<GetUserAdvertisementsDto> advertisement =
                    new Pagination_Model<GetUserAdvertisementsDto>()
                    {
                        Data = reader,
                        PageSize = pageSize,
                        TotalCount = totalCount,
                        CurrentPageNumber = currentPage
                    };

                return Ok(advertisement);
            }
            catch(SqlException sqlEx)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, sqlEx.Message);
            }
            catch(Exception ex)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, ex.Message);
            }
        }

        // GET
        [HttpGet]
        [Route("getselectedadvertisement/{advertisementId}")]
        [AllowAnonymous]
        public async Task<IActionResult> GetSelectedAdvertisement(int advertisementId)
        {
            
            var query = @"SELECT AdTable.ID, AdTable.adTitle, AdTable.adDescription, AdTable.adPrice, AdTable.ad_FireStore_imgUrl,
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
            
            try
            {
                var get = await _dbConn.QueryAsync(query, new {advertisementId = advertisementId});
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
        
        //GET ADOPTION ADVERTISEMENTS
        [HttpGet]
        [Route("searchtabadvertisements")]
        [AllowAnonymous]
        public async Task<IActionResult> GetSearchBarAdvertisements(int isForAdoption, int isMissing, int currentPageNumber, [FromQuery] string specieId, [FromQuery] string raceId, [FromQuery] string sizeId, [FromQuery] string districtId, [FromQuery] string title, [FromQuery] string minPrice, [FromQuery] string maxPrice)
        {
            
            int pagesize = 5;

            int skip = (currentPageNumber - 1) * pagesize;
            
            string query = @"SELECT AdTable.ID, AdTable.adTitle, AdTable.ad_FireStore_imgUrl, 
                            AdTable.isForAdoption, AdTable.isMissing, AdTable.districtID,
                            AdTable.SizeID, AdTable.RaceID, AdTable.SpecieID, AdTable.adPrice,
                            AdTable.userID, District_Table.districtName
                            FROM AdTable
                            INNER JOIN District_Table ON AdTable.districtID = District_Table.ID
                            WHERE AdTable.isForAdoption = @isForAdoption AND AdTable.isMissing = @isMissing AND 1 = 1";

            if (!string.IsNullOrWhiteSpace(specieId))
            {
                query += @" AND AdTable.SpecieID = @specieId";
            }

            if (!string.IsNullOrWhiteSpace(raceId))
            {
                query += @" AND AdTable.RaceID = @raceId";
            }
            
            if (!string.IsNullOrWhiteSpace(sizeId))
            {
                query += @" AND AdTable.SizeID = @sizeId";
            }

            if (!string.IsNullOrWhiteSpace(districtId))
            {
                query += @" AND AdTable.districtID = @districtId";
            }

            if (!string.IsNullOrWhiteSpace(title))
            {
                query += @" AND AdTable.adTitle LIKE @title";
            }

            if (!string.IsNullOrWhiteSpace(minPrice))
            {
                query += @" AND AdTable.adPrice >= @minPrice";
            }
            if (!string.IsNullOrWhiteSpace(maxPrice))
            {
                query += @" AND AdTable.adPrice <= @maxPrice";
            }

            query += @" ORDER BY AdTable.adTitle 
                    OFFSET @Skip ROWS FETCH NEXT @Take ROWS ONLY";
            
            string count = @"SELECT COUNT(*)
                            FROM AdTable
                            WHERE AdTable.isForAdoption = @isForAdoption AND AdTable.isMissing = @isMissing";
            
            if (!string.IsNullOrWhiteSpace(specieId))
            {
                count += @" AND AdTable.SpecieID = @specieId";
            }

            if (!string.IsNullOrWhiteSpace(raceId))
            {
                count += @" AND AdTable.RaceID = @raceId";
            }
            
            if (!string.IsNullOrWhiteSpace(sizeId))
            {
                count += @" AND AdTable.SizeID = @sizeId";
            }

            if (!string.IsNullOrWhiteSpace(districtId))
            {
                count += @" AND AdTable.districtID = @districtId";
            }

            if (!string.IsNullOrWhiteSpace(title))
            {
                count += @" AND AdTable.adTitle LIKE @title";
            }

            if (!string.IsNullOrWhiteSpace(minPrice))
            {
                count += @" AND AdTable.adPrice >= @minPrice";
            }

            if (!string.IsNullOrWhiteSpace(maxPrice))
            {
                count += @" AND AdTable.adPrice <= @maxPrice";
            }
            

            try
            {
                var reader = await _dbConn.QueryAsync<GetPublicAdvertisments>(query, new {isForAdoption = isForAdoption, isMissing = isMissing, Skip = skip, Take = pagesize, specieId = specieId, raceId = raceId, sizeId = sizeId, districtId = districtId, title = "%" + title + "%", minPrice = minPrice, maxPrice = maxPrice});

                int totalCount = _dbConn
                    .QueryAsync<int>(count, new {isForAdoption = isForAdoption, isMissing = isMissing, specieId = specieId, raceId = raceId, sizeId = sizeId, districtId = districtId, title = "%" + title + "%", minPrice = minPrice, maxPrice = maxPrice }).Result
                    .FirstOrDefault();

                Pagination_Model<GetPublicAdvertisments> advertisements = new Pagination_Model<GetPublicAdvertisments>()
                {
                    Data = reader,
                    PageSize = pagesize,
                    TotalCount = totalCount,
                    CurrentPageNumber = currentPageNumber
                };

                return Ok(advertisements);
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
        
        //UPDATE Ad
        [HttpPut("{adId}")]
        [Authorize]
        public async Task<IActionResult> UpdateAd([FromBody] AdvertisementDTO adDto, int adId)
        {
            IActionResult response = NoContent();
            
            var adData = await _dbConn.GetAsync<Ad_Table>(adId);
            
            var locationData = await _dbConn.GetAsync<Map_Table>(adData.mapID);
            
            Map_Table mapTable = new Map_Table()
            {
                ID = locationData.ID,
                Longitude = adDto.lon,
                Latitude = adDto.lat
            };
            
            try
            {
                bool wasMapUpdated = await _dbConn.UpdateAsync<Map_Table>(mapTable);

                if (wasMapUpdated)
                {
                    Ad_Table adTable = new Ad_Table()
                    {
                        ID = adId,
                        adTitle = adDto.adTitle,
                        adDescription = adDto.adDescription,
                        adPrice = adDto.adPrice,
                        ad_FireStore_imgUrl = adDto.ad_FireStore_imgUrl,
                        isForAdoption = adDto.isForAdoption,
                        isMissing = adDto.isMissing,
                        districtID = adDto.districtID,
                        mapID = mapTable.ID,
                        userID = adDto.userID,
                        SpecieID = adDto.SpecieID,
                        RaceID = adDto.RaceID,
                        SizeID = adDto.SizeID
                    };

                    bool wasAdUpdated = await _dbConn.UpdateAsync<Ad_Table>(adTable);

                    if (wasAdUpdated)
                    {
                        response = NoContent();
                    }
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

        //DELETE AD
        [HttpDelete("{advertisementId}")]
        [Authorize]
        public async Task<IActionResult> DeleteAdvertisement(int advertisementId)
        {
            IActionResult response = Unauthorized();
            string deleteQuery = @"DELETE FROM User_has_favorites WHERE User_has_favorites.adID = @advertisementId
                                   DELETE FROM AdTable WHERE AdTable.ID = @advertisementId";

            try
            {
                var deleteAdvertisement = await _dbConn.QueryAsync(deleteQuery, new {advertisementId = advertisementId});
                return Ok(deleteAdvertisement);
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