using Microsoft.Extensions.Configuration;
using SendGrid;
using SendGrid.Helpers.Mail;
using System;
using System.Collections.Generic;
using System.Net.Mail;
using System.Text;
using WriteSphere.Services.Abstraction;
namespace WriteSphere.Services.Implementation;

public class EmailService : IEmailService
{
    private readonly IConfiguration _configuration;

    public EmailService(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    public async Task SendOtpEmailAsync(string email, string otpCode)
   {
        var apiKey = _configuration["SendGrid:ApiKey"];
        var fromEmail = _configuration["SendGrid:FromEmail"];

        var client = new SendGridClient(apiKey); //creates the sendgrid client tht communicates with sendgrid

        var from = new EmailAddress(fromEmail, "WriteSphere");  //creats the sender

        var to = new EmailAddress(email); // recipient

        var subject = "Your WriteSphere OTP";

        var plainTextContent =
            $"Your WriteSphere OTP is {otpCode}. " +
            "This OTP is valid for 5 minutes.";

        var htmlContent =
            $"<p>Your WriteSphere OTP is:</p>" +
            $"<h2>{otpCode}</h2>" +
            $"<p>This OTP is valid for 5 minutes.</p>";

        //email msg object
        var message = MailHelper.CreateSingleEmail(from, to, subject, plainTextContent, htmlContent);

        //sends the email through sendgrid
        var response = await client.SendEmailAsync(message);

        if (!response.IsSuccessStatusCode)
        {
            throw new InvalidOperationException("Failed to send OTP email.");

        }
    }
}