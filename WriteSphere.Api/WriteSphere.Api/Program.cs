using WriteSphere.Services.Abstraction;
using WriteSphere.Services.Implementation;  
using WriteSphere.Store.Abstraction;
using WriteSphere.Store.Implementation;
using WriteSphere.Api.ExceptionHandling;


var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();

builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactPolicy", policy =>
    {
        policy
            .WithOrigins("http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

//Di
builder.Services.AddScoped<IUserService, UserService>();
builder.Services.AddScoped<IUserStore, UserStore>();

builder.Services.AddScoped<IAdminStore, AdminStore>();
builder.Services.AddScoped<IAdminService, AdminService>();

builder.Services.AddScoped<IPostService, PostService>();
builder.Services.AddScoped<IPostStore, PostStore>();

builder.Services.AddScoped<IEmailService, EmailService>();

builder.Services.AddScoped<IImageService, ImageService>();

builder.Services.AddExceptionHandler<GlobalExceptionHandler>();
builder.Services.AddProblemDetails();

builder.Services.AddScoped<ICategoryStore, CategoryStore>();
builder.Services.AddScoped<ICategoryService, CategoryService>();

builder.Services.AddScoped<IContentTypeStore, ContentTypeStore>();
builder.Services.AddScoped<IContentTypeService, ContentTypeService>();

builder.Services.AddScoped<IAiSummaryService, AiSummaryService>();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();
builder.Services.AddSwaggerGen();

var app = builder.Build();

app.UseCors("ReactPolicy");
app.UseSwagger();
app.UseSwaggerUI();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}
app.UseExceptionHandler();

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
