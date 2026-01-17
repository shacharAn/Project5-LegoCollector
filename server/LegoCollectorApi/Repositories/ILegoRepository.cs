using LegoCollectorApi.Models;

namespace LegoCollectorApi.Repositories;

public interface ILegoRepository
{
    List<LegoSet> GetAll();
    LegoSet Add(LegoSet set);
    bool Delete(int id);
}
