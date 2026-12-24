using Microsoft.AspNetCore.Mvc;
using WebApplication1.Domain;
using WebApplication1.Repository;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace WebApplication1.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StudentController : ControllerBase
    {
        private readonly IStudentRepo studentRepo;

        public StudentController(IStudentRepo studentRepo)
        {
            this.studentRepo = studentRepo;
        }
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await studentRepo.GetAll());
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(string id)
        {
            var student =  await studentRepo.GetById(id);

            if (student == null)
                return NotFound();

            return Ok(student);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteById(string id)
        {
            bool isStudentDelete = await  studentRepo.DeleteById(id);
            if(isStudentDelete)
            {
                return Ok("Student deleted Successfully");
            }
            return NotFound();


        }

        [HttpPost]

        public async Task<IActionResult> AddStudent(Student stud)
        {
            await studentRepo.AddStudent(stud);
            return Ok("Student Added Successfully !");
        }
    }
}
