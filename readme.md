# Web Proxy Test Application using Axios

This application tests a set of allowed and blocked websites by sending HTTP requests through a proxy (or directly if no proxy is configured) to verify their expected accessibility. It uses Axios to make HTTP requests, and the results are displayed in the terminal.

## Table of Contents

- [Installation](#installation)
- [Usage](#usage)
- [Files](#files)
- [Configuration](#configuration)
- [Test Results](#test-results)

## Installation

1. Clone or download the repository.
2. Run `npm install axios` to install the required dependencies.

```bash
npm install axios
```

## Usage

After installing the dependencies, you can run the application using Node.js. The script will read two CSV files (sites_allowed.csv and sites_blocked.csv) to determine the URLs to test.

To run the tests, use the following command:

```bash
node webproxy_test.js
```

## Configurable Concurrency

You can set the concurrency (number of parallel requests) by using the CONCURRENCY environment variable. The default value is 5.

To change the concurrency to, for example, 8:

```bash
CONCURRENCY=8 node webproxy_test.js
```

## Files

| File Name          | Description                                   |
|--------------------|-----------------------------------------------|
|**webproxy_test.js**| The main script to run the tests.
|**sites_allowed.csv**| A CSV file containing URLs of sites that should be allowed. Each line should have one URL.|
|**sites_blocked.csv**| A CSV file containing URLs of sites that should be blocked. Each line should have one URL.|

Example sites_allowed.csv:

```csv
http://example1.com
http://example2.com
```
Example sites_blocked.csv:
```csv
http://blockedexample1.com
http://blockedexample2.com
```

## Configuration

Axios Timeout: The script has a 10-second timeout for each request. If a request takes longer, it will be treated as a failure.

Environment Variable CONCURRENCY: Controls the number of requests to run in parallel. Default value is 5.

## Test Results

Once the tests are complete, the script will display a summary of the results:

```text

Overall Result: Pass or Fail based on whether all tests succeeded.

Total Tests: Total number of URLs tested.

Allowed Success: Number of allowed sites that responded successfully.

Blocked Success: Number of blocked sites that correctly failed to respond.

Allowed Fail: Number of allowed sites that failed to respond.

Blocked Fail: Number of blocked sites that incorrectly responded.

Example Output:
=== TEST SUMMARY ===
Overall Result: PASS
Total Tests: 10
Total Time: 3.45 seconds
Allowed Success: 5
Allowed Fail: 0
Blocked Success: 5
Blocked Fail: 0
Passed: 10 (100%)
Failed: 0 (0%)

```
## License
This project is licensed under the MIT License

