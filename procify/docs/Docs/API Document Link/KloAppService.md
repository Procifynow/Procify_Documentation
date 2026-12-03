---
sidebar_position: 13
sidebar_label: "KloAppService"
title: "PROCIFY API: KloAppService"
toc_max_heading_level: 3
---

# PROCIFY API: KloAppService

## Classes

### Class KloAppService

**Classdesc**

Base class which is extended by all the interactable objects

**Version**

6.0

**Since**

6.0

**Todo**

##### Constructors

###### constructor

- new KloAppService(app_service_info, txn, method, queryString, headers, data): KloAppService

- **Parameters**

  | Name             | Type           | Description |
  |------------------|----------------|-------------|
  | app_service_info | m_app_services | @@@         |
  | txn              | KloTransaction | @@@         |
  | method           | string         | @@@         |
  | queryString      | string         | @@@         |
  | headers          | any            | @@@         |
  | data             | any            | @@@         |

  **Returns KloAppService**

  Overrides KloObject.constructor

##### Properties

| Name            | Type       | Default        | Description |
|-----------------|------------|----------------|-------------|
| moduleNamespace | string     | "KloObject"    | @@@         |
| moduletype      | ModuleType | ModuleType.BOL | @@@         |
| requestInfo     | @@@        |                | @@@         |
| EMPTY_STRING    | string     | ""             | @@@         |

##### Accessors

###### admVersion

- get admVersion(): string

- **Returns string**

  returns current adm version

  **Description**

  get current adm version

  **Example**

      let admVer = object.admVersion; //object is an instance of kloObject

  Inherited from KloObject.admVersion

###### appServiceId

- get appServiceId(): string

- **Returns string**

  app service id

  **Description**

  returns the app service id.

  **Example**

      public onExecute(): Promise<any>{
       let appserviceId = this.appServiceId;
      }

###### coreFwVersion

- get coreFwVersion(): string

- **Returns string**

  returns current coreFw version

  **Description**

  get current coreFw version

  **Example**

      let coreFwVer = object.coreFwVersion; //object is an instance of kloObject

  Inherited from KloObject.coreFwVersion

###### currentLandscape

- get currentLandscape(): string

- **Returns string**

  returns current landscape

  **Description**

  get current landscape

  **Example**

      let currentLandscape = object.currentLandscape; //object is an instance of kloObject

  Inherited from KloObject.currentLandscape

###### data

- get data(): any

- **Returns any**

  data provided in the https request made to the app service.

  **Description**

  returns the data provided in the https request made to the app service. If the request content-type is application/json, then the data will be a JSON object. Otherwise data will be string.

  **See**

  headers to get the content-type of the request.

  **Example**

      public onExecute(): Promise<any>{
       let ent = await this.txn.createEntityP("m_service_request", this.data);
       await this.txn.commitP();
       return ent.service_id;
      }

###### flavor

- get flavor(): string

- **Returns string**

  flavor of the app service

  **Description**

  returns the flavor of the app service.

  **Example**

      public onExecute(): Promise<any>{
       let flavor = this.flavor;
      }

###### headers

- get headers(): any

- **Returns any**

  headers of the https request to app service call

  **Description**

  returns the headers of the service call. Headers provided in the https request will be returned.

  **Example**

      public onExecute(): Promise<any>{
       let headers = this.headers;
       if(headers.context-type != "application/json"){
          throw Error("Unsupported content type");
       }
      }

###### kloBaseVersion

- get kloBaseVersion(): string

- **Returns string**

  returns current kloBase version

  **Description**

  get current kloBase version

  **Example**

      let kloBaseVer = object.kloBaseVersion; //object is an instance of kloObject

  Inherited from KloObject.kloBaseVersion

###### method

- get method(): RequestMethods

- **Returns RequestMethods**

  https request method of the call

  **Description**

  returns the https request method of the call.

  **Example**

      public onExecute(): Promise<any>{
       let method = this.method;
       console.log("Reached server in method: " + method");
      }

###### operatingFlavor

- get operatingFlavor(): string

- **Returns string**

  String representing the current operating flavor name

  **Description**

  Gets the flavor (application module) where this app service is executing. This is the same as the flavor property but provides a consistent interface across different classes.

  **Example**

      public onExecute(): Promise<any> {
          let flavor = this.operatingFlavor;
          console.log("Service executing in flavor:", flavor);
      }

  **See**

  flavor for the same functionality

  Overrides KloObject.operatingFlavor

###### operatingFlavorVersion

- get operatingFlavorVersion(): string

- **Returns string**

  String representing the current operating flavor version

  **Description**

  Gets the version of the flavor where this app service is executing. This is the same as the version property but provides a consistent interface across different classes.

  **Example**

      public onExecute(): Promise<any> {
          let version = this.operatingFlavorVersion;
          console.log("Service executing in version:", version);
      }

  **See**

  version for the same functionality

  Overrides KloObject.operatingFlavorVersion

###### params

- get params(): string

- **Returns string**

  parameters of the app service

  **Description**

  returns the parameters of the service call. The app service call has parameters, which are provided when the app service is created. It is a string provided when creating the app service.

  **Example**

      public onExecute(): Promise<any>{
       let params = this.params;
       let allowedObject = JSON.parse(params);
       if(data.object_id != allowedObject.object_id){
           throw Error("Not Allowed");
       }
      }

###### requestid

- get requestid(): string

- **Returns string**

  String representing the unique request identifier

  **Description**

  Gets the unique request identifier for tracking this app service call. This identifier helps in correlating logs and debugging across different system components.

  **Example**

      public onExecute(): Promise<any> {
          let reqId = this.requestid;
          console.log("Processing service request:", reqId);
          return this.processRequest();
      }

  Overrides KloObject.requestid

###### riskyLogParams

- get riskyLogParams(): \[: string, : string, : string\]

- FW Internal

  **Returns \[: string, : string, : string\]**

  Inherited from KloObject.riskyLogParams

###### searchParams

- get searchParams(): any

- **Returns any**

  search parameters of the https request to app service call in JSON format

  **Description**

  returns the search parameters of the service call. When making a GET HTTP request, the request parameters sent will be returned in JSON format.

  **Example**

      public onExecute(): Promise<any>{
       let searchParams = this.searchParams;
       let data = await this.getAllData(searchParams); // getting some data
       return data;
      }

###### serviceInfo

- get serviceInfo(): m_app_services

- **Returns m_app_services**

  app service info

  **Description**

  returns the app service info.

  **Example**

      public onExecute(): Promise<any>{
       let serviceInformation = this.serviceInfo;
       serviceInformation.auth // returns true if service is authenticated else false
      }

###### sharedVersion

- get sharedVersion(): string

- **Returns string**

  returns shared version

  **Description**

  get current shared version

  **Example**

      let sharedVer = object.sharedVersion; //object is an instance of kloObject

  Inherited from KloObject.sharedVersion

###### txn

- get txn(): KloTransaction

- **Returns KloTransaction**

  KloTransaction instance associated with service call

  **Description**

  returns the KloTransaction associated with service call

  **See**

  KloTransaction

  **Example**

      public onExecute(): Promise<any>{
       let txn = this.txn;
       let ent = await txn.createEntityP("m_service_request", this.data);
      }

###### version

- get version(): string

- **Returns string**

  version of the app service

  **Description**

  returns the version of the app service.

  **Example**

      public onExecute(): Promise<any>{
       let version = this.version;
      }

###### admVersion

- get admVersion(): string

- **Returns string**

  returns current adm version

  **Description**

  get current adm version

  **Example**

      let admVer = object.admVersion; //object is an instance of kloObject

  Inherited from KloObject.admVersion

###### coreFwVersion

- get coreFwVersion(): string

- **Returns string**

  returns current coreFw version

  **Description**

  get current coreFw version

  **Example**

      let coreFwVer = object.coreFwVersion; //object is an instance of kloObject

  Inherited from KloObject.coreFwVersion

###### kloBaseVersion

- get kloBaseVersion(): string

- **Returns string**

  returns current kloBase version

  **Description**

  get current kloBase version

  **Example**

      let kloBaseVer = object.kloBaseVersion; //object is an instance of kloObject

  Inherited from KloObject.kloBaseVersion

###### landscape

- get landscape(): string

- **Returns string**

  returns current landscape

  **Description**

  get current landscape

  **Example**

      let landscape = object.landscape; //object is an instance of kloObject

  Inherited from KloObject.landscape

###### sharedVersion

- get sharedVersion(): string

- **Returns string**

  returns current shared version

  **Description**

  get current shared version

  **Example**

      let sharedVer = object.sharedVersion; //object is an instance of kloObject

  Inherited from KloObject.sharedVersion

##### Methods

###### error

- error(...msg): void

- **Parameters**

  | Name | Type        | Description                              |
  |------|-------------|------------------------------------------|
  | msg  | unknown\[\] | Variable number of messages to be logged |

  **Returns void**

  void

  **Description**

  Prints error log messages for serious problems that need immediate attention. Error logs indicate failures, exceptions, or critical issues that prevent normal application operation and require investigation or user intervention.

  **Example**

      kloObject.error("Database connection failed", connectionString);
      kloObject.error("Validation error", fieldName, errorDetails);
      kloObject.error("Critical system failure", systemComponent, errorCode);

  Inherited from KloObject.error

###### getFlavorVersionFromFv

- getFlavorVersionFromFv(fvid): {}

- **Parameters**

  | Name | Type   | Description   |
  |------|--------|---------------|
  | fvid | string | fvid to parse |

  **Returns {}**

  {flavor, version}

  - **flavor: string**

  - **version: string**

  **Description**

  get flavor and version from fvid

  **Example**

      let flvVer = object.getFlavorVersionFromFv("flavor_version"); //object is an instance of kloObject

  Inherited from KloObject.getFlavorVersionFromFv

###### getFlavorVersionFromFvid

- getFlavorVersionFromFvid(fvid): {  
      accountID: string;  
      flavor: string;  
      version: string;  
  }

- **Parameters**

  | Name | Type   | Description   |
  |------|--------|---------------|
  | fvid | string | fvid to parse |

  **Returns {     accountID: string;     flavor: string;     version: string; }**

  {accountID, flavor, version}

  - **accountID: string**

  - **flavor: string**

  - **version: string**

  **Description**

  get accountID, flavor and version from fvid

  **Example**

      let accFlvVer = object.getFlavorVersionFromFvid("5_flavor_6-0-1"); //object is an instance of kloObject

  Inherited from KloObject.getFlavorVersionFromFvid

###### getMajorVerFromFv

- getMajorVerFromFv(fvid): string

- **Parameters**

  | Name | Type   | Description   |
  |------|--------|---------------|
  | fvid | string | fvid to parse |

  **Returns string**

  returns flavor_majorVer

  **Description**

  get flavor_majorVer from fvid

  **Example**

      let flv_majVer = object.getMajorVerFromFv("flavor_version"); //object is an instance of kloObject

  Inherited from KloObject.getMajorVerFromFv

###### getMinorFvFromFv

- getMinorFvFromFv(fvid): string

- **Parameters**

  | Name | Type   | Description   |
  |------|--------|---------------|
  | fvid | string | fvid to parse |

  **Returns string**

  returns flavor_minorVer

  **Description**

  get flavor_minorVer from fvid

  **Example**

      let flv_minnorVer = object.getMinorFvFromFv("flavor_version"); //object is an instance of kloObject

  Inherited from KloObject.getMinorFvFromFv

###### getParsedFv

- getParsedFv(flavor, version): string

- **Parameters**

  | Name    | Type   | Description     |
  |---------|--------|-----------------|
  | flavor  | string | flavor to join  |
  | version | string | version to join |

  **Returns string**

  returns flavor_version

  **Description**

  joins flavor and version by "\_"

  **Example**

      let flv_ver = object.getParsedFv("flavor", "version"); //object is an instance of kloObject

  Inherited from KloObject.getParsedFv

###### getParsedFvid

- getParsedFvid(accountID, flavor, version): string

- **Parameters**

  | Name      | Type             | Description       |
  |-----------|------------------|-------------------|
  | accountID | string \| number | accountID to join |
  | flavor    | string           | flavor to join    |
  | version   | string           | version to join   |

  **Returns string**

  returns accountID_flavor_version

  **Description**

  joins accountID, flavor and version by "\_"

  **Example**

      let acc_flv_ver = object.getParsedFvid("5", "flavor", "version"); //object is an instance of kloObject

  Inherited from KloObject.getParsedFvid

###### getParsedVersionsFromFv

- getParsedVersionsFromFv(fvid): {  
      majorVer: string;  
      minorVer: string;  
      patchVer: string;  
  }

- **Parameters**

  | Name | Type   | Description   |
  |------|--------|---------------|
  | fvid | string | fvid to parse |

  **Returns {     majorVer: string;     minorVer: string;     patchVer: string; }**

  returns {majorVer, minorVer, patchVer}

  - **majorVer: string**

  - **minorVer: string**

  - **patchVer: string**

  **Description**

  get major version, minor version and patch version

  **Example**

      let majMinPat = object.getParsedVersionsFromFv("flavor_version"); //object is an instance of kloObject

  Inherited from KloObject.getParsedVersionsFromFv

###### getPatchVerFromFv

- getPatchVerFromFv(fvid): string

- **Parameters**

  | Name | Type   | Description   |
  |------|--------|---------------|
  | fvid | string | fvid to parse |

  **Returns string**

  returns flavor_patchVer

  **Description**

  get flavor_patchVer from fvid

  **Example**

      let flv_patchVer = object.getPatchVerFromFv("flvor_version"); //object is an instance of kloObject

  Inherited from KloObject.getPatchVerFromFv

###### info

- info(...msg): void

- **Parameters**

  | Name | Type        | Description                              |
  |------|-------------|------------------------------------------|
  | msg  | unknown\[\] | Variable number of messages to be logged |

  **Returns void**

  void

  **Description**

  Prints informational log messages for general application flow and important events. Info logs are used to track the normal operation of the application and highlight significant business events or milestones.

  **Example**

      kloObject.info("User logged in successfully", userID);
      kloObject.info("Order processed", orderID, "for customer", customerID);
      kloObject.info("Transaction completed", transactionDetails);

  Inherited from KloObject.info

###### onExecute

- onExecute(): Promise\<any\>

- **Returns Promise\<any\>**

  whatever is returned from the onExecute method will be returned to the client.

  **Description**

  onExecute method is called when the app service is called. In your app service file, you must implement this method.

  **Example**

      public onExecute(): Promise<any>{
       let txn = this.txn;
       let ent = await txn.createEntityP("m_service_request", this.data);
       await txn.commitP();
       return ent.service_id;
      }

###### throw

- throw(message, errorCode?, moreInfo?, subarray?, errorType?): void

- **Parameters**

  | Name      | Type         | Attributes   | Description                                                           |
  |-----------|--------------|--------------|-----------------------------------------------------------------------|
  | message   | string       |              | The main error message describing what went wrong                     |
  | errorCode | string       | \<Optional\> | Optional error code for categorizing the error type                   |
  | moreInfo  | any          | \<Optional\> | Additional context information about the error                        |
  | subarray  | KloError\[\] | \<Optional\> | Array of child KloError objects for nested error scenarios            |
  | errorType | ErrorType    | \<Optional\> | Type classification of the error (e.g., validation, system, business) |

  **Returns void**

  void - This method throws an error and does not return

  **Description**

  Throws a KloError with the specified message and additional information. This method creates a structured error object, logs the error message, and then throws it. Use this method to throw application-specific errors with consistent formatting and logging.

  **Throws**

  Always throws a KloError with the provided information

  **Example**

      // Simple error
      kloObject.throw("Invalid user ID provided");

      // Error with code and context
      kloObject.throw("Database connection failed", "DB001", {server: "prod-db", timeout: 30});

      // Complex error with nested errors
      kloObject.throw("Order processing failed", "ORD001", orderData, [validationError], ErrorType.BUSINESS_ERROR);

  Inherited from KloObject.throw

###### trace

- trace(...msg): void

- **Parameters**

  | Name | Type        | Description                              |
  |------|-------------|------------------------------------------|
  | msg  | unknown\[\] | Variable number of messages to be logged |

  **Returns void**

  void

  **Description**

  Prints trace-level log messages for detailed debugging information. Trace logs are the most detailed level of logging and are typically used during development for following code execution flow and understanding detailed behavior.

  **Example**

      kloObject.trace("Entering method", methodName, "with parameters", params);
      kloObject.trace("Processing item", itemIndex, "of", totalItems);

  Inherited from KloObject.trace

###### warn

- warn(...msg): void

- **Parameters**

  | Name | Type        | Description                              |
  |------|-------------|------------------------------------------|
  | msg  | unknown\[\] | Variable number of messages to be logged |

  **Returns void**

  void

  **Description**

  Prints warning log messages for potentially problematic situations. Warning logs indicate issues that are not critical but should be monitored, such as deprecated API usage, performance concerns, or recoverable errors.

  **Example**

      kloObject.warn("Deprecated method used", methodName, "consider using", newMethodName);
      kloObject.warn("Performance threshold exceeded", executionTime, "ms");
      kloObject.warn("Configuration missing", configKey, "using default value", defaultValue);

  Inherited from KloObject.warn

###### getModularObject

- getModularObject(moduleType): KloObject

- **Parameters**

  | Name       | Type       | Description |
  |------------|------------|-------------|
  | moduleType | ModuleType | @@@         |

  **Returns KloObject**

  Inherited from KloObject.getModularObject
