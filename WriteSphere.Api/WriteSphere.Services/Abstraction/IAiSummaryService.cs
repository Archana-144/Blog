using System;
using System.Collections.Generic;
using System.Text;

namespace WriteSphere.Services.Abstraction
{
    public interface IAiSummaryService
    {
        Task<string> GenerateSummaryAsync(string content);
    }
}
