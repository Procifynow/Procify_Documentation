---
sidebar_position: 12
sidebar_label: "EventContext"
title: "PROCIFY API: EventContext"
toc_max_heading_level: 3
---

# PROCIFY API: EventContext

## Classes

### Class EventContext

**Classdesc**

Base class which is extended by all the interactable objects

**Version**

6.0

**Since**

6.0

**Todo**

##### Constructors

###### constructor

- new EventContext(pm): EventContext

- **Parameters**

  | Name | Type               | Description |
  |------|--------------------|-------------|
  | pm   | PersistanceManager | @@@         |

  **Returns EventContext**

  Overrides KloObject.constructor

##### Properties

| Name            | Type                       | Default        | Description |
|-----------------|----------------------------|----------------|-------------|
| eventInfo       | m_entityeventsubscriptions |                | @@@         |
| moduleNamespace | string                     | "KloObject"    | @@@         |
| moduletype      | ModuleType                 | ModuleType.BOL | @@@         |
| object          | any                        |                | @@@         |
| EMPTY_STRING    | string                     | ""             | @@@         |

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

###### kloBaseVersion

- get kloBaseVersion(): string

- **Returns string**

  returns current kloBase version

  **Description**

  get current kloBase version

  **Example**

      let kloBaseVer = object.kloBaseVersion; //object is an instance of kloObject

  Inherited from KloObject.kloBaseVersion

###### operatingFlavor

- get operatingFlavor(): string

- **Returns string**

  String representing the current operating flavor name

  **Description**

  Gets the flavor (application module) currently being operated on. Flavor represents the application module or domain context where the event is executing.

  **Example**

      let flavor = eventContext.operatingFlavor;
      console.log("Operating in flavor:", flavor); // e.g., "order_management", "inventory"

  Overrides KloObject.operatingFlavor

###### operatingFlavorVersion

- get operatingFlavorVersion(): string

- **Returns string**

  String representing the current operating flavor version

  **Description**

  Gets the version of the flavor currently being operated on. This represents the specific version of the application module being used.

  **Example**

      let version = eventContext.operatingFlavorVersion;
      console.log("Flavor version:", version); // e.g., "1.0", "2.1.5"

  Overrides KloObject.operatingFlavorVersion

###### requestid

- get requestid(): string

- **Returns string**

  String representing the unique request identifier

  **Description**

  Gets the unique request identifier associated with the current transaction. This ID helps track requests across different system components and logs.

  **Example**

      let reqId = eventContext.requestid;
      console.log("Processing request:", reqId);

  Overrides KloObject.requestid

###### riskyLogParams

- get riskyLogParams(): \[: string, : string, : string\]

- FW Internal

  **Returns \[: string, : string, : string\]**

  Inherited from KloObject.riskyLogParams

###### sharedVersion

- get sharedVersion(): string

- **Returns string**

  returns shared version

  **Description**

  get current shared version

  **Example**

      let sharedVer = object.sharedVersion; //object is an instance of kloObject

  Inherited from KloObject.sharedVersion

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

###### addEndpoint

- addEndpoint(endpoint, type, channel, object?, onlydirtyobject?, onlyRootEntity?): EndPointBean

- **Parameters**

  | Name            | Type                 | Default | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
  |-----------------|----------------------|---------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  | endpoint        | string \| string\[\] |         | endpoint id or array of endpoint ids to which the data message has to be sent. Based on the type of endpoint the id will be if type is BP_USER then endpoint has to be BP_ID. The data message will be sent to all the endpoints active of user's in the BP. if type is ENDPOINT then endpoint has to be ENDPOINT_ID. The data message will be sent to the endpoint, it can be a device or it can be an external system. if type is USER then endpoint has to be USER_ID. The data message will be send to all the endpoints active of the user. |
  | type            | EndpointType         |         | based on the type endpoint will be processed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
  | channel         | ChannelType          |         | filter to restrict the endpoint-ids qualify to this channel type only. The final result of endpoints will be filters based on the channel type. If not provided the default is DEVICE                                                                                                                                                                                                                                                                                                                                                            |
  | object          | KloEntity            | null    | This object specifies which object's data has to be sent to the endpoint. The message will be generated for the whole object's BO tree. All the child entities which are dirty will be sent. If object is not provided, the event object will be used as the object to send the data message.                                                                                                                                                                                                                                                    |
  | onlydirtyobject | boolean              | true    | When sending the data message, by default only the dirty child entity objects will be sent. But if all the child entity objects irrespective of their dirty state has to be sent, set the parameter to false. This will trigger all the child entity objects irrespective of their dirty state.                                                                                                                                                                                                                                                  |
  | onlyRootEntity  | boolean              | false   | When sending the data message, by default its value is false then All its child also will be in be in message. if its value is true then only the root entity will be in message.                                                                                                                                                                                                                                                                                                                                                                |

  **Returns EndPointBean**

  EndpointBean containing all the details regarding the message.

  **Description**

  addEndpoint API is used to trigger data messages to endpoints. Adding an endpoint will send a the data message to the endpoint. This can be used to sync endpoints (explained below) to updated data. This will trigger message a specific audience or huge number of endpoints.

  **See**

  addEndpoint for adding endpoint using the kloTransaction instance.

  **Example**

      txn.addEndpoint("BP001", EndpointType.BP_USER, ChannelType.DEVICE, myBO);
      The above example will trigger a myBO data message to all the devices (ChannelType.DEVICE) of the users assigned to BP001 (EndpointType.BP_USER).

      txn.addEndpoint("BP001", EndpointType.BP_USER, ChannelType.DEVICE, myBO, false);
      This example is same as the above one, but this will trigger message will all the dirty and non dirty child entities of myBO.

###### addNotification

- addNotification(template, usersObject?, to_list?, cc_list?, ref_id?, params?): NotificationBean

- addNotification is an API which can be used to trigger notification to the users. This can be used to trigger SMS, EMAIL and push notification for a given set of users with a specific template. addNotification should only be called on the server environment. This API will trigger a notification, it will be add notification to queue, it will picked and processed based on the queue. For filling the variables in the template, EventContext's object will be used by default. So, use addNotification for triggering notifications which are not immediately required. Eg. Status update, Report generated notification,... For triggering the notification immediately, use KloTransaction#sendInstantNotification

  **Parameters**

  | Name        | Type             | Attributes   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
  |-------------|------------------|--------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  | template    | string           |              | notification template id should be provided for template. Notification template can be crated using {elink notification editor documentation}.                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
  | usersObject | any              | \<Optional\> | UserObject can be used to provide custom properties to the template which are not provided from the event object. The same properties from event Object will be overridden by the userObject if present.                                                                                                                                                                                                                                                                                                                                                                                                    |
  | to_list     | string\[\]       | \<Optional\> | to_list is an array of string (user_id / mobile number / email id) to which the notification has to be sent. If none is provided the current env user will be taken. Email, mobile, and Endpoints of the user will be used from the user details with user_id. If email is disabled or template not present, all email ids in the list will be ignored. If SMS is disabled or template not present, all mobile numbers in the list will be ignored. mobile number / email address / Push notification endpoint is pulled from user id. If App is enabled, all the endpoints will get the push notification. |
  | cc_list     | string\[\]       | \<Optional\> | cc_list is only used for email.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
  | ref_id      | string           | \<Optional\> | ref_id can be used to keep a reference of the spool table entries                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
  | params      | PARAMS_FOR_NOTIF | \<Optional\> | @@@                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

  **Returns NotificationBean**

  NotificationBean containing all the information regarding the triggered notification. The returned notification bean can further be customized before committing the transaction using NotificationBean APIs.

  **See**

  - sendInstantNotification for sending instant notifications
  - addNotification for the same API via KloTransaction instance.

  **Example**

      txn.addNotification("reportComplete", null, {reportid: "Age Report"}, ["user101", "user104"], ["user002"]);
      The example shows a notification triggered for template reportGenStatusUpdate
      Notification template: for EMAIL type.
      Report : <%=reportid%> is generated.

      The reportid from the userObject will be substituted and EMAIL will be sent with
      Report : Age Report is generated.
      TO: user101@email.com, user104@email.com
      CC: user02@email.com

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

###### getEventInfo

- getEventInfo(): any

- **Returns any**

  Frozen object containing current event information from entity metadata

  **Description**

  Gets information about the current executing event from entity metadata. When you create an event subscription in an entity, this method provides access to the event subscription details that triggered the current execution.

  **Example**

      let eventInfo = eventContext.getEventInfo();
      console.log("Channel Type:", eventInfo.channel_type);
      console.log("Event Type:", eventInfo.event_type);
      console.log("Entity Name:", eventInfo.entityname);

  **See**

  getEventType to get only the event type

###### getEventType

- getEventType(): EventType

- **Returns EventType**

  EventType enum value representing the current event (e.g., ON_CREATE, ON_UPDATE, BEFORE_QUERY)

  **Description**

  Gets the specific event type that triggered the current rule execution. This method extracts the event type from the event information, providing a quick way to determine what kind of event is being processed.

  **Example**

      let eventType = eventContext.getEventType();
      if (eventType === "ON_CREATE") {
          console.log("Entity is being created");
      } else if (eventType === "BEFORE_QUERY") {
          console.log("Query is about to execute");
      }

  **See**

  getEventInfo to get complete event information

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

###### getObject

- getObject(): KloEntity \| KloQueryForRule

- **Returns KloEntity \| KloQueryForRule**

  The event object - either KloEntity or KloQueryForRule based on rule type

  **Description**

  Gets the object that triggered the current event or rule execution. During rule execution, this returns the responsible object that caused the event. For entity-based rules, this returns a KloEntity instance. For query-based rules, this returns a KloQueryForRule instance.

  **Example**

      // In an entity rule callback
      let entityInstance = eventContext.getObject(); // Returns KloEntity
      entityInstance.property = "new value"; // Sets property value

      // In a query rule callback
      let queryInstance = eventContext.getObject(); // Returns KloQueryForRule
      queryInstance.property = "filter value"; // Adds where condition to query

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

###### getQueryP

- getQueryP(queryid): Promise\<KloQuery\<KloEntity\>\>

- **Parameters**

  | Name    | Type   | Description                            |
  |---------|--------|----------------------------------------|
  | queryid | string | : Query Name or entity name as string. |

  **Returns Promise\<KloQuery\<KloEntity\>\>**

  returns query instance.

  **Description**

  To get the query instance of given query name, call getQueryP method. Entity can also be used as a query without query modeling (Runtime Query). Use entity name as Query name.

  **See**

  getQueryP

  **Example**

      oEvent is the event in the query callBack parameter
      let query = await oEvent.getQueryP("d_ord_hdr");
      let es = await query.executeP();

###### getTxn

- getTxn(): KloTransaction

- **Returns KloTransaction**

  KloTransaction instance associated with the current event

  **Description**

  Gets the KloTransaction instance associated with the current event context. This transaction provides access to all transaction-level operations like querying, entity creation, committing changes, and managing the persistence context.

  **Example**

      let transaction = eventContext.getTxn();
      let hasDirtyObjects = transaction.hasDirtyObjects();
      if (hasDirtyObjects) {
          console.log("Transaction has dirty objects that need to be committed");
      }

      // Create new entities
      let newOrder = await transaction.createEntityP("d_order", {customer_id: "C001"});

  **See**

  KloTransaction for comprehensive transaction operations

###### getValueBag

- getValueBag(): Object

- **Returns Object**

  Object that can be used as a key-value store for temporary data

  **Description**

  Gets the value bag object for storing temporary data during rule execution. The value bag is a key-value storage that allows you to store any custom data during event processing. This data is local to the current environment and will not be transmitted between client and server.

  **Example**

      let valueBag = eventContext.getValueBag();
      valueBag.user = "PR001";
      valueBag.processedCount = 0;
      valueBag.tempData = {step: 1, status: "processing"};

      // Later in the same execution context
      console.log("Current user:", valueBag.user);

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

###### log

- log(message, otherInfo): void

- **Deprecated**

  Use info method instead for logging information

  \<\>

  **Parameters**

  | Name      | Type | Description                                        |
  |-----------|------|----------------------------------------------------|
  | message   | any  | The main message to be logged                      |
  | otherInfo | any  | Additional information to include in the log entry |

  **Returns void**

  **Description**

  Logs information messages during rule execution or event processing. This method is used for debugging and monitoring purposes during development and runtime.

  **Example**

      eventContext.log("Processing order", {orderId: "ORD001", status: "pending"});

  **See**

  info for the preferred logging method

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
