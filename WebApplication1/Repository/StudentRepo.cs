using MongoDB.Driver;
using WebApplication1.Domain;
using WebApplication1.Setting;

namespace WebApplication1.Repository
{
    public class StudentRepo : IStudentRepo
    {
        private readonly IMongoCollection<Student> _students;
        
        public StudentRepo(MongoDbSetting mongoDbSetting)
        {
            var client = new MongoClient(mongoDbSetting.ConnectionString);
            var database = client.GetDatabase(mongoDbSetting.Database);

            _students = database.GetCollection<Student>(mongoDbSetting.CollectionName);

        }

        public async Task<List<Student>> GetAll()
        {
            return await _students.Find(_ => true).ToListAsync();
        }

        public async Task<Student?> GetById(string id)
        {
            return await _students.Find(x => x.Id == id).FirstOrDefaultAsync();
        }

        public async Task<bool> DeleteById(string id)
        {
            var student = await _students.DeleteOneAsync(x => x.Id ==id);

            return student.DeletedCount > 0;


        }

        public async Task AddStudent(Student stud)
        {
            stud.Id = null;
            await _students.InsertOneAsync(stud);


        }
    }
}
