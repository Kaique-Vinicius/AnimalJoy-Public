using System;
using System.Collections.Specialized;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Runtime.InteropServices.ComTypes;
using System.Threading.Tasks;
using AnimalJoyAPI.DTOs;
using AnimalJoyAPI.Models;
using Dapper;
using Dapper.Contrib.Extensions;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Diagnostics;
using Microsoft.AspNetCore.Routing;
using Microsoft.Extensions.Configuration;

namespace AnimalJoyAPI.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class FavoritesController : ControllerBase
    {
        private readonly IDbConnection _dbConn;
        private readonly IConfiguration _configuration;
        
        public FavoritesController(IConfiguration configuration)
        {
            _configuration = configuration;
            _dbConn = new SqlConnection(_configuration.GetConnectionString("AnimalJoy"));
        }
        
        //POST USER FAV ADS
        [HttpPost]
        [Route("addFavoiteAdverts")]
        [Authorize]
        public async Task<IActionResult> AddFavAd([FromBody] User_has_favorites favoritesDto)
        {
            IActionResult response = Unauthorized();
            
            User_has_favorites favAds = new User_has_favorites()
            {
                adID = favoritesDto.adID,
                userID = favoritesDto.userID
            };
            
            try
            {
                int favAdId = await _dbConn.InsertAsync(favAds);

                if (favAdId > 0)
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
        
        //GET User Fav Ads
        [HttpGet]
        [Route("getFavoriteAdverts")]
        [Authorize]
        public async Task<IActionResult> GetFavAds(int currentPageNumber)
        {
            int pagesize = 5;

            int skip = (currentPageNumber - 1) * pagesize;
            
            var userUid = User.Claims.FirstOrDefault(x => x.Type == "user_id")?.Value;
            
            string query = @"SELECT AdTable.adTitle, AdTable.adPrice, AdTable.ad_FireStore_imgUrl,
                            AdTable.isForAdoption, AdTable.isMissing, AdTable.ID,
                            District_Table.districtName
                            FROM User_has_favorites
                            INNER JOIN AdTable ON User_has_favorites.adID = AdTable.ID
                            INNER JOIN District_Table ON AdTable.districtID = District_Table.ID
                            INNER JOIN User_Table ON User_has_favorites.userID = User_Table.ID
                            WHERE User_Table.userFirebase_UID = @uid
                            ORDER BY AdTable.adTitle
                            OFFSET @Skip ROWS FETCH NEXT @Take ROWS ONLY";

            string count = @"SELECT COUNT(*)
                            FROM User_has_favorites
                            INNER JOIN User_Table ON User_has_favorites.userID = User_Table.ID
                            WHERE User_Table.userFirebase_UID = @uid";

            try
            {
                var reader = await _dbConn.QueryAsync<UserFavoriteAds>(query, new{uid = userUid, Skip = skip, Take = pagesize});

                var totalCount = _dbConn.QueryAsync<int>(count, new{uid = userUid}).Result.FirstOrDefault();

                Pagination_Model<UserFavoriteAds> advertisements = new Pagination_Model<UserFavoriteAds>()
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

        [HttpGet]
        [Route("checkForFavoriteAd")]
        [Authorize]
        public async Task<IActionResult> CheckForFavorite(int adId, int userId)
        {
            string query = @"SELECT * 
                            FROM User_has_favorites 
                            WHERE User_has_favorites.adID = @adId AND User_has_favorites.userID = @userId";

            try
            {
                var response = await _dbConn.QueryAsync(query, new {adId = adId, userID = userId});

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

        [HttpDelete]
        [Route("deleteFavoriteAd")]
        [Authorize]
        public async Task<IActionResult> RemoveFavorite(int adId, int userId)
        {

            string query = @"DELETE 
                            FROM User_has_favorites
                            Where User_has_favorites.adID = @adId 
                            AND User_has_favorites.userID = @userId";
            
            try
            {
                var wasRemoved = await _dbConn.QueryAsync(query, new {adId = adId, userId = userId });

                return Ok(wasRemoved);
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

        
        
        
        
        
        [HttpPost]
        [Route("addFavoriteEvent")]
        [Authorize]
        public async Task<IActionResult> AddFavEvent([FromBody] User_has_Favorite_Events favoritesDto)
        {
            IActionResult response = Unauthorized();

            User_has_Favorite_Events favEvents = new User_has_Favorite_Events()
            {
                eventID = favoritesDto.eventID,
                userID = favoritesDto.userID
            };

            try
            {
                int adFavEv = await _dbConn.InsertAsync(favEvents);

                if (adFavEv > 0)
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

        [HttpGet]
        [Route("getFavoriteEvents")]
        [Authorize]
        public async Task<IActionResult> GetFavoriteEvents(int currentPageNumber)
        {
            
            int pagesize = 5;

            int skip = (currentPageNumber - 1) * pagesize;
            
            var userUid = User.Claims.FirstOrDefault(x => x.Type == "user_id")?.Value;
            
            string query = @"SELECT Events_Table.eventName, Events_Table.eventFireStore_imgUrl, Events_Table.eventDate,
                            Events_Table.eventDateEnd, District_Table.districtName, Events_Table.ID
                            FROM User_has_Favorites_Events
                            INNER JOIN Events_Table ON User_has_Favorites_Events.eventID = Events_Table.ID
                            INNER JOIN District_Table ON Events_Table.districtID = District_Table.ID
                            INNER JOIN User_Table ON User_has_Favorites_Events.userID = User_Table.ID
                            WHERE User_Table.userFirebase_UID = @uid
                            ORDER BY Events_Table.eventName
                            OFFSET @Skip ROWS FETCH NEXT @Take ROWS ONLY";

            string count = @"SELECT COUNT(*)
                            FROM User_has_Favorites_Events
                            INNER JOIN User_Table ON User_has_Favorites_Events.userID = User_Table.ID
                            WHERE User_Table.userFirebase_UID = @uid";

            try
            {
                var reader = await _dbConn.QueryAsync<User_Favorite_Events>(query, new {uid = userUid, Skip = skip, Take = pagesize});

                var totalCount = _dbConn.QueryAsync<int>(count, new {uid = userUid}).Result.FirstOrDefault();

                Pagination_Model<User_Favorite_Events> favorites = new Pagination_Model<User_Favorite_Events>()
                {
                    Data = reader,
                    PageSize = pagesize,
                    TotalCount = totalCount,
                    CurrentPageNumber = currentPageNumber
                };

                return Ok(favorites);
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

        [HttpGet]
        [Route("checkForFavoriteEvent")]
        [Authorize]
        public async Task<IActionResult> checkForFavoriteEvent(int eventId, int userId)
        {
            var query = @"SELECT * 
                        FROM User_has_Favorites_Events
                        WHERE User_has_Favorites_Events.eventID = @eventId AND User_has_Favorites_Events.userID = @uid";

            try
            {
                var response = await _dbConn.QueryAsync(query, new {eventID = eventId, uid = userId});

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

        [HttpDelete]
        [Route("removeEventFromFavs")]
        [Authorize]
        public async Task<IActionResult> removeEventFromFavs(int eventId, int userId)
        {
            string query = @"DELETE 
                            FROM User_has_Favorites_Events
                            WHERE User_has_Favorites_Events.eventID = @eventId 
                            AND User_has_Favorites_Events.userID = @userId";

            try
            {
                var wasRemoved = await _dbConn.QueryAsync(query, new {eventId = eventId, userId = userId});

                return Ok(wasRemoved);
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