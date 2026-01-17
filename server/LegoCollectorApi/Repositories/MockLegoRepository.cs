using LegoCollectorApi.Models;

namespace LegoCollectorApi.Repositories;

public class MockLegoRepository : ILegoRepository
{
    private readonly List<LegoSet> _sets = new()
    {
        new LegoSet { Id = 1, Name = "Star Wars X-Wing", Price = 249.90m },
        new LegoSet { Id = 2, Name = "Technic Bugatti", Price = 1599.00m }
    };

    private int _nextId;

    public MockLegoRepository()
    {
        _nextId = _sets.Count == 0 ? 1 : _sets.Max(s => s.Id) + 1;
    }

    public List<LegoSet> GetAll() => _sets;

    public LegoSet Add(LegoSet set)
    {
        set.Id = _nextId++;
        _sets.Add(set);
        return set;
    }

    public bool Delete(int id)
    {
        var item = _sets.FirstOrDefault(s => s.Id == id);
        if (item == null) return false;
        _sets.Remove(item);
        return true;
    }
}
