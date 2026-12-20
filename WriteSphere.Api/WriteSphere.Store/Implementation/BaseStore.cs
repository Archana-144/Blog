using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;
using System;
using System.Threading.Tasks;

namespace WriteSphere.Store.Implementation
{
    public abstract class BaseStore
    {
        private readonly string _connectionString;

        protected BaseStore(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("DefaultConnection")
                ?? throw new InvalidOperationException("Connection string 'DefaultConnection' not found in configuration.");
        }

        /// <summary>
        /// Creates and asynchronously opens a new SqlConnection to the database.
        /// </summary>
        protected async Task<SqlConnection> GetOpenConnectionAsync()
        {
            var connection = new SqlConnection(_connectionString);
            await connection.OpenAsync();
            return connection;
        }

        /// <summary>
        /// Creates a new unopened SqlConnection.
        /// </summary>
        protected SqlConnection CreateConnection()
        {
            return new SqlConnection(_connectionString);
        }
    }
}
