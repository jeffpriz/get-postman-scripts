# Privacy Policy

The Get Postman Scripts Azure DevOps extension runs as a pipeline task on your configured agent. It uses the Postman API key you provide to request your Postman collections and, if enabled, environments from the Postman API. These records may contain personal information, credentials, or other sensitive data.

## Data storage and sharing

The task writes the Postman API responses as JSON files in the output location you configure on the agent. The task sends requests to Postman; it does not send the downloaded data to the extension publisher. Azure DevOps, Postman, your agent host, and any services you choose to use with the output have their own data handling and retention practices.

Pipeline logs can contain collection or environment names and identifiers, file paths, and error details. Debug logs can also include request options containing the Postman API key. Use an Azure Pipelines secret variable for the key, restrict access to logs and output files, and review files before publishing them as artifacts or committing them to a repository.

## Retention and control

The task does not automatically delete the downloaded files. You control the output location and are responsible for deleting the files and managing pipeline logs, artifacts, and any copies according to your organization's retention policies. Manage or revoke the API key through Postman.

## Questions

For questions about this extension and its privacy practices, [open an issue](https://github.com/jeffpriz/get-postman-scripts/issues). Do not include API keys or other sensitive information in an issue.
