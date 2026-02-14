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
using Microsoft.VisualBasic;

namespace AnimalJoyAPI.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class Events : ControllerBase
    {
        private readonly IDbConnection _dbConn;
        private readonly IConfiguration _configuration;

        public Events(IConfiguration configuration)
        {
            _configuration = configuration;
            _dbConn = new SqlConnection(_configuration.GetConnectionString("AnimalJoy"));
        }
        
        //GET USER EVENTS
        [HttpGet]
        [Route("getUserEvents")]
        [Authorize]
        public async Task<IActionResult> GetUserEvents(int currentPageNumber)
        {
            int pagesize = 5;

            int skip = (currentPageNumber - 1) * pagesize;
            
            var userUid = User.Claims.FirstOrDefault(x => x.Type == "user_id")?.Value;
            
            string query = @"SELECT Events_Table.ID, Events_Table.eventName, Events_Table.eventDate, 
                            Events_Table.eventDateEnd, Events_Table.eventFireStore_imgUrl, District_Table.districtName
                            FROM Events_Table
                            INNER JOIN District_Table ON Events_Table.districtID = District_Table.ID
                            INNER JOIN User_Table ON Events_Table.userID = User_Table.ID
                            WHERE User_Table.userFirebase_UID = @uid
                            ORDER BY Events_Table.eventName
                            OFFSET @Skip ROWS FETCH NEXT @Take ROWS ONLY";

            string count = @"SELECT COUNT(*)
                            FROM Events_Table
                            INNER JOIN User_Table ON Events_Table.userID = User_Table.ID
                            WHERE User_Table.userFirebase_UID = @uid";
            
            try
            {
                
                var reader = await _dbConn.QueryAsync<GetUserEventsDto>(query, new {uid = userUid, Skip = skip, Take = pagesize}); 
                
                int totalCount = _dbConn.QueryAsync<int>(count, new {uid = userUid}).Result.FirstOrDefault();

                Pagination_Model<GetUserEventsDto> events = new Pagination_Model<GetUserEventsDto>()
                {
                    Data = reader,
                    PageSize = pagesize,
                    CurrentPageNumber = currentPageNumber,
                    TotalCount = totalCount
                };

                return Ok(events);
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
        
        //GET EVENT FOR UPDATE
        [HttpGet]
        [Route("updateevent")]
        [Authorize]
        public async Task<IActionResult> GetEventForUpdate(int eventId)
        {
            string query = @"SELECT Events_Table.eventName, Events_Table.eventDescription, 
                            Events_Table.eventFireStore_imgUrl, Events_Table.eventDate, Events_Table.eventDateEnd,
                            Events_Table.districtID, Map_Location.Latitude, Map_Location.Longitude,
                            District_Table.districtName 
                            FROM Events_Table
                            INNER JOIN Map_Location ON Events_Table.mapID = Map_Location.ID
                            INNER JOIN District_Table ON Events_Table.districtID = District_Table.ID
                            WHERE Events_Table.ID = @eventId";

            try
            {
                var get = await _dbConn.QueryAsync(query, new {eventId = eventId});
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

        [HttpGet]
        [Route("getselectedevent")]
        [AllowAnonymous]
        public async Task<IActionResult> GetSelectedEvent(int eventId)
        {
            string getEventData = @"SELECT Events_Table.eventName, Events_Table.eventDescription,
                                    Events_Table.eventFireStore_imgUrl, Events_Table.eventDate,
                                    Events_Table.eventDateEnd, User_Table.userEmail, User_Table.userName, 
                                    User_Table.userImgUrl, User_Table.userPhoneNumber, Map_Location.Latitude, 
                                    Map_Location.Longitude, District_Table.districtName, Events_Table.userID,
                                    Events_Table.ID
                                    FROM Events_Table
                                    INNER JOIN User_Table ON Events_Table.userID = User_Table.ID
                                    INNER JOIN Map_Location ON Events_Table.mapID = Map_Location.ID
                                    INNER JOIN District_Table ON Events_Table.districtID = District_Table.ID
                                    WHERE Events_Table.ID = @eventId";

            try
            {
                var getEvent = await _dbConn.QueryAsync(getEventData, new {eventId = eventId});

                return Ok(getEvent.FirstOrDefault());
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
        [Route("getHomeEvents")]
        [AllowAnonymous]
        public async Task<IActionResult> GetHomeEvents()
        {
            string query = @"SELECT DISTINCT TOP 4 Events_Table.ID, Events_Table.eventName, Events_Table.eventDate, 
                            Events_Table.eventDateEnd, Events_Table.eventFireStore_imgUrl, District_Table.districtName,
                            Events_Table.userID
                            FROM Events_Table
                            INNER JOIN Event_has_animals ON Events_Table.ID = Event_has_animals.eventID
                            INNER JOIN Animal_Table ON Event_has_animals.animalID = Animal_Table.ID
                            INNER JOIN District_Table ON District_Table.ID = Events_Table.districtID
                            ORDER BY Events_Table.eventName";

            try
            {
                var get = await _dbConn.QueryAsync(query);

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

        [HttpGet]
        [Route("geteventstab")]
        [AllowAnonymous]
        public async Task<IActionResult> GetEventsTab(int currentPageNumber, [FromQuery] string specieId, [FromQuery] string raceId, [FromQuery] string sizeId, [FromQuery] string districtId, [FromQuery] string title)
        {
            int pagesize = 5;

            int skip = (currentPageNumber - 1) * pagesize;
            
            string query = @"SELECT DISTINCT Events_Table.ID, Events_Table.eventName, Events_Table.eventDate, 
                            Events_Table.eventDateEnd, Events_Table.eventFireStore_imgUrl, District_Table.districtName,
                            Events_Table.userID
                            FROM Events_Table
                            INNER JOIN Event_has_animals ON Events_Table.ID = Event_has_animals.eventID
                            INNER JOIN Animal_Table ON Event_has_animals.animalID = Animal_Table.ID
                            INNER JOIN District_Table ON District_Table.ID = Events_Table.districtID
                            WHERE 1 = 1";

            if (!string.IsNullOrWhiteSpace(specieId))
            {
                query += @" AND Animal_Table.specieID = @specieId";
            }

            if (!string.IsNullOrWhiteSpace(raceId))
            {
                query += @" AND Animal_Table.raceID = @raceId";
            }

            if (!string.IsNullOrWhiteSpace(sizeId))
            {
                query += @" AND Animal_Table.sizeID = @sizeId";
            }

            if (!string.IsNullOrWhiteSpace(districtId))
            {
                query += @" AND Events_Table.districtID = @districtId";
            }

            if (!string.IsNullOrWhiteSpace(title))
            {
                query += @" AND Events_Table.eventName LIKE @title";
            }

            query += @" ORDER BY Events_Table.eventName
                     OFFSET @Skip ROWS FETCH NEXT @Take ROWS ONLY";

            string count = @"SELECT COUNT(DISTINCT Events_Table.ID)
                            FROM Events_Table
                            INNER JOIN Event_has_animals ON Events_Table.ID = Event_has_animals.eventID
                            INNER JOIN Animal_Table ON Event_has_animals.animalID = Animal_Table.ID
                            INNER JOIN District_Table ON District_Table.ID = Events_Table.districtID";

            if (!string.IsNullOrWhiteSpace(specieId))
            {
                count += @" AND Animal_Table.specieID = @specieId";
            }

            if (!string.IsNullOrWhiteSpace(raceId))
            {
                count += @" AND Animal_Table.raceID = @raceId";
            }
            
            if (!string.IsNullOrWhiteSpace(sizeId))
            {
                count += @" AND Animal_Table.sizeID = @sizeId";
            }

            if (!string.IsNullOrWhiteSpace(districtId))
            {
                count += @" AND Events_Table.districtID = @districtId";
            }

            if (!string.IsNullOrWhiteSpace(title))
            {
                count += @" AND Events_Table.eventName LIKE @title";
            }

            try
            {
                var reader = await _dbConn.QueryAsync<GetPublicEvents>(query, new {Skip = skip, Take = pagesize, specieId = specieId, raceId = raceId, districtId = districtId, title = "%" + title + "%", sizeId = sizeId });

                int totalCount = _dbConn.QueryAsync<int>(count, new { specieId = specieId, raceId = raceId, districtId = districtId, title = "%" + title + "%", sizeId = sizeId }).Result.FirstOrDefault();

                Pagination_Model<GetPublicEvents> events = new Pagination_Model<GetPublicEvents>()
                {
                    Data = reader,
                    PageSize = pagesize,
                    TotalCount = totalCount,
                    CurrentPageNumber = currentPageNumber
                };

                return Ok(events);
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

        //UPDATE EVENT
        [HttpPut("{eventId}")]
        [Authorize]
        public async Task<IActionResult> UpdateEvent([FromBody] EventsDTO eventDto, int eventId)
        {
            IActionResult response = NoContent();

            var eventData = await _dbConn.GetAsync<Event_Table>(eventId);

            var locationData = await _dbConn.GetAsync<Map_Table>(eventData.mapID);

            Map_Table mapTable = new Map_Table()
            {
                ID = locationData.ID,
                Longitude = eventDto.lon,
                Latitude = eventDto.lat
            };

            try
            {
                bool wasMapUpdated = await _dbConn.UpdateAsync<Map_Table>(mapTable);

                if (wasMapUpdated)
                {
                    Event_Table eventTable = new Event_Table()
                    {
                        ID = eventId,
                        eventName = eventDto.eventName,
                        eventDescription = eventDto.eventDescription,
                        eventFireStore_imgUrl = eventDto.eventFireStore_imgUrl,
                        eventDate = eventDto.eventDate,
                        eventDateEnd = eventDto.eventDateEnd,
                        userID = eventDto.userID,
                        districtID = eventDto.districtID,
                        mapID = mapTable.ID
                    };

                    bool wasEventUpdated = await _dbConn.UpdateAsync<Event_Table>(eventTable);

                    if (wasEventUpdated)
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

        //POST EVENT
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> PostEvent([FromBody] EventsDTO eventsDto)
        {
            IActionResult result = NoContent();

            Map_Table map = new Map_Table()
            {
                Latitude = eventsDto.lat,
                Longitude = eventsDto.lon
            };

            try
            {
                int mapId = await _dbConn.InsertAsync(map);

                if (mapId > 0)
                {
                    Event_Table eventTable = new Event_Table()
                    {
                        eventName = eventsDto.eventName,
                        eventDescription = eventsDto.eventDescription,
                        eventFireStore_imgUrl = eventsDto.eventFireStore_imgUrl,
                        eventDate = eventsDto.eventDate,
                        eventDateEnd = eventsDto.eventDateEnd,
                        mapID = mapId,
                        districtID = eventsDto.districtID,
                        userID = eventsDto.userID
                    };

                    int eventId = await _dbConn.InsertAsync(eventTable);

                    if (eventId > 0)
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
        
        //DELETE EVENT
        [HttpDelete]
        [Authorize]
        public async Task<IActionResult> DeleteEvent(int eventId)
        {
            string deleteEvent = @"DELETE 
                                FROM Event_has_animals
                                WHERE Event_has_animals.eventID = @eventId
                                
                                DELETE
                                FROM User_has_Favorites_Events 
                                WHERE User_has_Favorites_Events.eventID = @eventId

                                DELETE
                                FROM Events_Table
                                WHERE Events_Table.ID = @eventId";
                
            try
            {
                var response2 = await _dbConn.QueryAsync(deleteEvent, new {eventId = eventId});

                return Ok(response2);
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
