using WebApplication1.Repository;
using WebApplication1.Setting;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        // Optional: remove this block if Angular will use camelCase properties.
        options.JsonSerializerOptions.PropertyNamingPolicy = null;
    });

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.Configure<MongoDbSetting>(
    builder.Configuration.GetSection("MongoDbSettings"));

builder.Services.AddSingleton(sp =>
sp.GetRequiredService<Microsoft.Extensions.Options.IOptions<MongoDbSetting>>().Value);

builder.Services.AddSingleton<IStudentRepo, StudentRepo>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AngularDevClient", policy =>
    {
        policy
            .WithOrigins("http://a05e13b9b15e84909915312badb501f0-1935855267.us-east-1.elb.amazonaws.com:8080", "http://localhost:8080")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

app.UseSwagger();
app.UseSwaggerUI();

app.UseCors("AngularDevClient");

app.UseAuthorization();

app.MapControllers();

app.Run();