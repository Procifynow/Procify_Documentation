---
sidebar_position: 17
sidebar_label: "KloObject"
title: "PROCIFY API: KloObject"
toc_max_heading_level: 3
---

# PROCIFY API: KloObject

## Classes

### Class KloObject

**Classdesc**

Base class which is extended by all the interactable objects

**Version**

6.0

**Since**

6.0

**Todo**

##### Constructors

###### constructor

- new KloObject(): KloObject

- **Returns KloObject**

##### Properties

| Name            | Type       | Default        | Description |
|-----------------|------------|----------------|-------------|
| moduleNamespace | string     | "KloObject"    | @@@         |
| moduletype      | ModuleType | ModuleType.BOL | @@@         |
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

###### coreFwVersion

- get coreFwVersion(): string

- **Returns string**

  returns current coreFw version

  **Description**

  get current coreFw version

  **Example**

      let coreFwVer = object.coreFwVersion; //object is an instance of kloObject

###### currentLandscape

- get currentLandscape(): string

- **Returns string**

  returns current landscape

  **Description**

  get current landscape

  **Example**

      let currentLandscape = object.currentLandscape; //object is an instance of kloObject

###### kloBaseVersion

- get kloBaseVersion(): string

- **Returns string**

  returns current kloBase version

  **Description**

  get current kloBase version

  **Example**

      let kloBaseVer = object.kloBaseVersion; //object is an instance of kloObject

###### operatingFlavor

- get operatingFlavor(): string

- FW Internal

  **Returns string**

###### operatingFlavorVersion

- get operatingFlavorVersion(): string

- FW Internal

  **Returns string**

###### requestid

- get requestid(): string

- FW Internal

  **Returns string**

###### riskyLogParams

- get riskyLogParams(): \[: string, : string, : string\]

- FW Internal

  **Returns \[: string, : string, : string\]**

###### sharedVersion

- get sharedVersion(): string

- **Returns string**

  returns shared version

  **Description**

  get current shared version

  **Example**

      let sharedVer = object.sharedVersion; //object is an instance of kloObject

###### admVersion

- get admVersion(): string

- **Returns string**

  returns current adm version

  **Description**

  get current adm version

  **Example**

      let admVer = object.admVersion; //object is an instance of kloObject

###### coreFwVersion

- get coreFwVersion(): string

- **Returns string**

  returns current coreFw version

  **Description**

  get current coreFw version

  **Example**

      let coreFwVer = object.coreFwVersion; //object is an instance of kloObject

###### kloBaseVersion

- get kloBaseVersion(): string

- **Returns string**

  returns current kloBase version

  **Description**

  get current kloBase version

  **Example**

      let kloBaseVer = object.kloBaseVersion; //object is an instance of kloObject

###### landscape

- get landscape(): string

- **Returns string**

  returns current landscape

  **Description**

  get current landscape

  **Example**

      let landscape = object.landscape; //object is an instance of kloObject

###### sharedVersion

- get sharedVersion(): string

- **Returns string**

  returns current shared version

  **Description**

  get current shared version

  **Example**

      let sharedVer = object.sharedVersion; //object is an instance of kloObject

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

###### getModularObject

- getModularObject(moduleType): KloObject

- **Parameters**

  | Name       | Type       | Description |
  |------------|------------|-------------|
  | moduleType | ModuleType | @@@         |

  **Returns KloObject**
