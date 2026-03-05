# Setup 

To record web traffic on a Linux Rocky machine and generate an OpenText DevWeb script (main.js) with specific domain exclusions, follow these step-by-step instructions:

## Record Web Traffic to a .har File 

1. Open Chrome on your Rocky Linux machine.
2. Press F12 or right-click and select Inspect to open Chrome DevTools.
3. Navigate to the Network tab.
4. Ensure the Record button (top left) is red.
5. Check the Preserve log checkbox to ensure traffic isn't cleared during navigation.
6. Perform the business flow in the browser.
7. Once finished, right-click anywhere in the list of network requests and select Save all as HAR with content. Save the file (e.g., recording.har). 

## Configure Domain Exclusions 
Before generating the script, define which domains to ignore using a configuration file. 

1. Open VS Code.
2. Create a file named generator_config.yml in your script project directory.
3. Add the exclusion rules under the exclude section. 
    
For  example:
```yaml
filter:
  exclude:
    - domains: ["google-analytics.com", "fonts.googleapis.com"]
```
        
## Generate the DevWeb Script 

Use the OfflineGenerator (part of the DevWeb standalone toolset) to convert the HAR file into a main.js script.

1. Open a terminal and navigate to your project folder.
2. Run the following command, specifying the config file and the input HAR:

```bash
./OfflineGenerator -mode har -input recording.har -config generator_config.yml
```
      
This will process the HAR file and generate the script files, including main.js, while filtering out the domains specified in your .yml file. 

## Run the Script and Get Transaction Times
To run the script and see detailed transaction results (Pass/Fail and times), use the DevWeb engine with the -out or -summary flags. 
- Command:

```bash
./DevWeb -mode run -script <path_to_script_folder>
```
- To see transaction times: After execution, check the results folder for the output.txt or summary.json file. You can also view these live in the console during execution if the log level is set correctly in rts.yml. 


## Running with Multiple Iterations and Different User Accounts
 
To manage different user permissions (e.g., allowing or blocking access to google.com), you should use Parameterization and Proxy settings.

1. Define User Accounts: Create a .csv file (e.g., users.csv) with columns for username, password, and use_proxy.
2. Configure Access (Google.com):
    ◦ For users who should be blocked, you can configure the script to use a non-existent or restrictive proxy, or use logic in main.js to skip requests based on the user parameter.
    ◦ Example logic in main.js:

```javascript
if (param.use_proxy === "true") {
    // Logic to route through a specific proxy or allow the call
    const response = web.url({ url: "https://www.google.com" });
} else {
    // Logic to skip or simulate a block
    log.info("Access to Google blocked for this user.");
}
```


3. Run Multiple Iterations: Use the -iterations flag or set the count in your rts.yml file:
```bash
./DevWeb -mode run -script <path_to_script_folder> -iterations 10
 ```      