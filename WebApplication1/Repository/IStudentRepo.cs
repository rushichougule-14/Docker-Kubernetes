using WebApplication1.Domain;

namespace WebApplication1.Repository
{
    public interface IStudentRepo
    {
        Task<List<Student>> GetAll();

        Task<Student> GetById(string id);

        Task<bool> DeleteById(string id);

        Task AddStudent(Student stud);

    }
}
