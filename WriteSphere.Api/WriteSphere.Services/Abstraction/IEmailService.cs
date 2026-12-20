using System;
using System.Collections.Generic;
using System.Text;

namespace WriteSphere.Services.Abstraction
{
    public interface IEmailService
    {
        Task SendOtpEmailAsync(string email, string otpCode);

    }
}
