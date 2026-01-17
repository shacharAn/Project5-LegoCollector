using LegoCollectorApi.Models;
using LegoCollectorApi.Repositories;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace LegoCollectorApi.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class LegoController : ControllerBase
{
    private readonly ILegoRepository _repo;
    public LegoController(ILegoRepository repo) => _repo = repo;

    [HttpGet]
    public IActionResult GetAll()
    {
        return Ok(_repo.GetAll());
    }

    public record AddLegoRequest(string Name, decimal Price);

    [HttpPost]
    public IActionResult Add([FromBody] AddLegoRequest req)
    {
        var created = _repo.Add(new LegoSet { Name = req.Name, Price = req.Price });
        return Ok(created);
    }

    [HttpDelete("{id:int}")]
    public IActionResult Delete(int id)
    {
        var ok = _repo.Delete(id);
        if (!ok) return NotFound(new { message = "Not found" });
        return NoContent();
    }
}
