---
sidebar_position: 20
sidebar_label: "KloTransaction"
title: "PROCIFY API: KloTransaction"
toc_max_heading_level: 3
---

# PROCIFY API: KloTransaction

## Classes

### Class KloTransaction

**Classdesc**

Base class which is extended by all the interactable objects

**Version**

6.0

**Since**

6.0

**Todo**

##### Constructors

###### constructor

- new KloTransaction(txnName): KloTransaction

- FW Internal

  **Parameters**

  | Name    | Type   | Description |
  |---------|--------|-------------|
  | txnName | string | @@@         |

  **Returns KloTransaction**

  Overrides KloObject.constructor

##### Properties

| Name                | Type       | Default        | Attributes   | Description                                                                                                                                |
|---------------------|------------|----------------|--------------|--------------------------------------------------------------------------------------------------------------------------------------------|
| currentTraceObject  | StackTrace |                | \<Optional\> | Contains the current stack trace object from all activities of the transaction. Will be populated only if enableStackTrace is set to true. |
| enableQueryStats    | boolean    | true           |              | FW Internal                                                                                                                                |
| enableStackTrace    | boolean    | null           | \<Optional\> | Enables the stack trace for the transaction. Can be used to check the queries executed in the transaction during debugging.                |
| mDepVh              | @@@        |                | @@@          |                                                                                                                                            |
| moduleNamespace     | string     | "KloObject"    |              | @@@                                                                                                                                        |
| moduletype          | ModuleType | ModuleType.BOL |              | @@@                                                                                                                                        |
| postCommitCallbacks | @@@        |                | @@@          |                                                                                                                                            |
| stactTrace          | @@@        |                | \<Optional\> | Contains the stack trace of the transaction. Will be populated only if enableStackTrace is set to true.                                    |
| EMPTY_STRING        | string     | ""             |              | @@@                                                                                                                                        |

##### Accessors

###### \$GLOBAL

- get \$GLOBAL(): EnvGlobal

- It a read write data for the user to set and global variables to be used in the transaction. Variables can be set and get from this object, which will be available throughout the transaction (client & server). Getter is provided for accessing the global object

  **Returns EnvGlobal**

  Application role object.

  **See**

  \$GLOBAL setter also for transaction global variables.

  **Example**

      this.txn.$GLOBAL
      let phone = txn.$GLOBAL.phone;

- set \$GLOBAL(data): void

- It a read write data for the user to set and global variables to be used in the transaction. Variables can be set and get from this object, which will be available throughout the transaction (client & server). Setter is provided for modifying the global object

  **Parameters**

  | Name | Type      | Description                  |
  |------|-----------|------------------------------|
  | data | EnvGlobal | Data to store in transaction |

  **Returns void**

  Application role object.

  **See**

  \$GLOBAL setter also for transaction global variables.

  **Example**

      this.txn.$GLOBAL.phone = 'IPHONE 15'
      let phone = txn.$GLOBAL.phone;

###### \$SYSTEM

- get \$SYSTEM(): EnvSystem

- Can be used to get the current env system details eg: landscape, flavor, version, tenant. This a read only data. Do not modify the data. \$SYSTEM will always be populated.

  **Returns EnvSystem**

  Environment system object.

  **See**

  - getChannelType for getting the userID directly.
  - \$GLOBAL for transaction global variables.

  **Example**

      let system = this.txn.$SYSTEM;
      let tenant = system.tenantID;
      let flavor  = system.flavor;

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

- FW Internal

  **Returns string**

  Overrides KloObject.operatingFlavor

###### operatingFlavorVersion

- get operatingFlavorVersion(): string

- FW Internal

  **Returns string**

  Overrides KloObject.operatingFlavorVersion

###### pm

- get pm(): PersistanceManager

- FW Internal

  **Returns PersistanceManager**

###### requestid

- get requestid(): string

- FW Internal

  **Returns string**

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

- addEndpoint(endpoint, type, channel, object, onlydirtyobject?, onlyRootEntity?): EndPointBean

- **Parameters**

  | Name            | Type                 | Default | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
  |-----------------|----------------------|---------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  | endpoint        | string \| string\[\] |         | endpoint id or array of endpoint ids to which the data message has to be sent. Based on the type of endpoint the id will be if type is BP_USER then endpoint has to be BP_ID. The data message will be sent to all the endpoints active of user's in the BP. if type is ENDPOINT then endpoint has to be ENDPOINT_ID. The data message will be sent to the endpoint, it can be a device or it can be an external system. if type is USER then endpoint has to be USER_ID. The data message will be send to all the endpoints active of the user. |
  | type            | EndpointType         |         | based on the type endpoint will be processed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
  | channel         | ChannelType          |         | filter to restrict the endpoint-ids qualify to this channel type only. The final result of endpoints will be filters based on the channel type. If not provided the default is DEVICE                                                                                                                                                                                                                                                                                                                                                            |
  | object          | KloEntity            |         | This object specifies which object's data has to be sent to the endpoint. The message will be generated for the whole object's BO tree. All the child entities which are dirty will be sent.                                                                                                                                                                                                                                                                                                                                                     |
  | onlydirtyobject | boolean              | true    | When sending the data message, by default only the dirty child entity objects will be sent. But if all the child entity objects irrespective of their dirty state has to be sent, set the parameter to false. This will trigger all the child entity objects irrespective of their dirty state.                                                                                                                                                                                                                                                  |
  | onlyRootEntity  | boolean              | false   | @@@                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |

  **Returns EndPointBean**

  EndpointBean containing all the details regarding the message.

  **Description**

  addEndpoint API is used to trigger data messages to endpoints. Adding an endpoint will send a the data message to the endpoint. This can be used to sync endpoints (explained below) to updated data. This will trigger message a specific audience or huge number of endpoints.

  **See**

  addEndpoint for adding endpoint in event context.

  **Example**

      txn.addEndpoint("BP001", EndpointType.BP_USER, ChannelType.DEVICE,myBO);
      The above example will trigger a myBO data message to all the devices (ChannelType.DEVICE) of the users assigned to BP001 (EndpointType.BP_USER).

      txn.addEndpoint("BP001", EndpointType.BP_USER, ChannelType.DEVICE,myBO, false);
      This example is same as the above one, but this will trigger message will all the dirty and non dirty child entities of myBO.

###### addNotification

- addNotification(template, entObject, userObject?, to_list?, cc_list?, ref_id?, params?): NotificationBean

- addNotification is an API which can be used to trigger notification to the users. This can be used to trigger SMS, EMAIL and push notification for a given set of users with a specific template. addNotification should only be called on the server environment. This API will trigger a notification, it will be add notification to queue, it will picked and processed based on the queue. So, use addNotification for triggering notifications which are not immediately required. Eg. Status update, Report generated notification,...

  Do not use for:

  1.  Triggering time critical notification which has to be sent immediately. Notification triggered with this API will be added to queue and will be processed later based on queue / service availability. For triggering the notification immediately, use sendInstantNotification

  **Parameters**

  | Name       | Type             | Attributes   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
  |------------|------------------|--------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  | template   | string           |              | notification template id should be provided for template. Notification template can be crated using {elink notification editor documentation}.                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
  | entObject  | KloEntity        |              | Object is a entity object from which data can be used to replace the template variables.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
  | userObject | any              | \<Optional\> | UserObject can be used to provide custom properties to the template which are not provided from the object. The same properties from entObject will be overridden by the userObject.                                                                                                                                                                                                                                                                                                                                                                                                                        |
  | to_list    | string\[\]       | \<Optional\> | to_list is an array of string (user_id / mobile number / email id) to which the notification has to be sent. If none is provided the current env user will be taken. Email, mobile, and Endpoints of the user will be used from the user details with user_id. If email is disabled or template not present, all email ids in the list will be ignored. If SMS is disabled or template not present, all mobile numbers in the list will be ignored. mobile number / email address / Push notification endpoint is pulled from user id. If App is enabled, all the endpoints will get the push notification. |
  | cc_list    | string\[\]       | \<Optional\> | cc_list is only used for email.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
  | ref_id     | string           | \<Optional\> | ref_id can be used to keep a reference of the spool table entries                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
  | params     | PARAMS_FOR_NOTIF | \<Optional\> | @@@                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

  **Returns NotificationBean**

  NotificationBean containing all the information regarding the triggered notification. The returned notification bean can further be customized before committing the transaction using NotificationBean APIs.

  **See**

  - sendInstantNotification for sending instant notifications
  - addNotification for the same API via event object.

  **Example**

      txn.addNotification("reportComplete", null, {reportid: "Age Report"}, ["user101", "user104"], ["user002"]);
      The example shows a notification triggered for template reportGenStatusUpdate
      Notification template: for EMAIL type.
      Report : <%=reportid%> is generated.

      The reportid from the userObject will be substituted and EMAIL will be sent with
      Report : Age Report is generated.
      TO: user101@email.com, user104@email.com
      CC: user02@email.com

###### addToRoot

- addToRoot(QImpl, flavor, version): void

- FW internal

  public method to get rootQuery from transaction.

  **Parameters**

  | Name    | Type                  | Description |
  |---------|-----------------------|-------------|
  | QImpl   | KloQuery\<KloEntity\> | @@@         |
  | flavor  | string                | @@@         |
  | version | string                | @@@         |

  **Returns void**

###### attachBusy

- attachBusy(fn): void

- **Parameters**

  | Name | Type     | Description                                                                   |
  |------|----------|-------------------------------------------------------------------------------|
  | fn   | Function | A callback function that will be invoked with the busy state (true or false). |

  **Returns void**

  doesn't return anything

  **Description**

  Attaches a busy handler function to the transaction. This handler will be triggered whenever fireBusy is called with a boolean value.

  This is useful for managing busy indicators in the UI by listening to changes in the transaction's busy state.

  **See**

  fireBusy to trigger the busy state change.

  **Example**

      this.txn.fireBusy(true) // This will trigger the attachBusy event

###### attachDataChange

- attachDataChange(fn): void

- **Parameters**

  | Name | Type     | Description                                        |
  |------|----------|----------------------------------------------------|
  | fn   | Function | the function to be bound to the data change event. |

  **Returns void**

  doesn't return anything.

  **Description**

  data change is a event which is triggered when the data of transaction is changed. attachDataChange is used to attach a callback function to the data change event. This will be called with parameter supplied to fireDataChange method.

  **See**

  - detachDataChange for detaching the callback function from the data change event.
  - fireDataChange for triggering the data change event.

  **Example**

      this.txn.attachDataChange(oController.onDataChange)

###### attachErrorChange

- attachErrorChange(fn): void

- Framework internal method.

  **Parameters**

  | Name | Type     | Description |
  |------|----------|-------------|
  | fn   | Function | @@@         |

  **Returns void**

###### attachOnAfterCommit

- attachOnAfterCommit(func): Promise\<void\>

- **Parameters**

  | Name | Type     | Description |
  |------|----------|-------------|
  | func | Function | @@@         |

  **Returns Promise\<void\>**

###### commitP

- commitP(): Promise\<void\>

- **Returns Promise\<void\>**

  **Description**

  This method persist with the changes to DB.

  **Throws**

  **Example**

      await txn.commitP();

###### createEntityP

- createEntityP(entityName, entityJson?, deepClone?, mappingRule?): Promise\<KloEntity\>

- **Parameters**

  | Name        | Type         | Attributes   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
  |-------------|--------------|--------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  | entityName  | string       |              | name of the entity for which the new object has to be created.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
  | entityJson  | any          | \<Optional\> | valid JSON Representation of Entity or Entity object itself. Object representation can be partial. When JSON / Entity is provided, the property value is looked up, if the property exists, it is copied. Primary key with ID series is ignored. If a non root entity is created, primary keys of parent entity should be provided in the JSON itself. If object belonging to different entity is provided, copying one property with another property can be achieved with mappingRule parameter. All the fields marked internal ID series are populated. All the fields with default values are populated with default values. |
  | deepClone   | boolean      | \<Optional\> | whether to copy the relation data of the entity recursively. Entity can have relation to other entities who can have relation with more entities and so on. Thus, when a KloEntity object is provided as entityJson param, it will recursively load all the relations and create in the new entity object. JSON as entityJSON is also supported with deepClone as long as the properties and relations are properly provided.                                                                                                                                                                                                    |
  | mappingRule | MappingRules | \<Optional\> | mappingRule is an optional property which can be used for mapping property and relations of a different JSON or entity object. check MappingRules for more information on mapping rules.                                                                                                                                                                                                                                                                                                                                                                                                                                         |

  **Returns Promise\<KloEntity\>**

  newly created entity object

  **Description**

  This method creates a new entity object for the specified entity name, and returns the newly created entity object KloEntity. Users can specify the properties data while creating the object. If it is a new child entity it is mandatory to supply the parent entity primary keys. onAfterCreate method of the will be called at the end of newEntityP function execution.

  **See**

  - upsertEntityP for updating if data is already present or create if not.
  - newEntityP for creating entity with KloEntitySet API.

  **Throws**

  KloError instance.

  **Example**

      let ent_1 = await txn.createEntityP("d_no_hdr"); // newly entity object is created for d_no_hdr entity.
      ent_1.short_text = "CreateEntityP API demo";

      let ent_2 = await txn.createEntityP("d_no_hdr", {
       short_text: "CreateEntityP API demo",
       description:"This object is created for transaction.createEntityP API demo."
      }); // short_text and description is provided in the entityJson object.

      let ent_3 = await txn.createEntityP("d_no_hdr", {
       short_text: "CreateEntityP API demo",
       description:"This object is created for transaction.createEntityP API demo.",
       item: [
           {"itemid": 1, "count": 45},
           {"itemid": 1, "count": 45, reason: "Item is used for some purpose."}
       ]
      }, true ) // deep clone is provided as true, this will copy the value for entity object of d_no_hdr and also creates entity in item relation with values provided.
      // 2nd parameter entityJson can be both JSON object and entity object.

      let ent_4 = await txn.createEntityP("d_no_work_order", {
       short_description: "CreateEntityP API demo",
       description:"This object is created for transaction.createEntityP API demo.",
       orders: [
           {"itemid": 1, "nos": 45},
           {"itemid": 1, "nos": 45, reason: "Item is used for some purpose."}
           ]
       },
       true, // deep clone
       [ // mapping rule
           "short_description:short_text", // short_description will be copied form short_text
           "item:orders",
           "item/count:orders/nos"
       ]);

###### createTransaction

- createTransaction(flavor?): Promise\<KloTransaction\>

- **Parameters**

  | Name   | Type   | Attributes   | Description                                                                                                                                                                             |
  |--------|--------|--------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  | flavor | string | \<Optional\> | Optional flavor name for creating a transaction in a different application module. If not provided, uses the current transaction's flavor. Avoid using this parameter unless necessary. |

  **Returns Promise\<KloTransaction\>**

  Promise that resolves to a new KloTransaction instance

  **Description**

  Creates a new transaction instance with the same environment context as the current transaction. The new transaction will inherit the environment variables from the current transaction but will have a fresh persistence context. This is useful for operations that need to be isolated from the main transaction.

  **Example**

      // Create a transaction in the same flavor
      let newTxn = await txn.createTransaction();
      let query = await newTxn.getQueryP("d_order");

      // Create a transaction in a different flavor
      let eamTxn = await txn.createTransaction("eam");
      let eamEntity = await eamTxn.createEntityP("d_asset");

  **See**

  createTransaction for static transaction creation

###### deCacheVH

- deCacheVH(entityname): Promise\<void\>

- This method is used for decaching the VH of Entity.

  **Parameters**

  | Name       | Type   | Description                       |
  |------------|--------|-----------------------------------|
  | entityname | string | Name of the Entity to decache VH. |

  **Returns Promise\<void\>**

  **Example**

      await this.txn.deCacheVH("d_no_hdr");

###### detachDataChange

- detachDataChange(fn): void

- **Parameters**

  | Name | Type     | Description                                             |
  |------|----------|---------------------------------------------------------|
  | fn   | Function | the function to be detached from the data change event. |

  **Returns void**

  doesn't return anything.

  **Description**

  detachDataChange is used to detach a callback function from the data change event of the transaction.

  **See**

  - attachDataChange for attaching the callback function to the data change event.
  - fireDataChange for triggering the data change event.

  **Example**

      this.txn.detachDataChange(oController.onDataChange)

###### detachErrorChange

- detachErrorChange(fn): void

- Framework internal method.

  **Parameters**

  | Name | Type     | Description |
  |------|----------|-------------|
  | fn   | Function | @@@         |

  **Returns void**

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

###### executeOnAfterCommitCB

- executeOnAfterCommitCB(isSuccess, result?): Promise\<void\>

- **Parameters**

  | Name      | Type    | Attributes   | Description |
  |-----------|---------|--------------|-------------|
  | isSuccess | boolean |              | @@@         |
  | result    | any     | \<Optional\> | @@@         |

  **Returns Promise\<void\>**

###### fireBusy

- fireBusy(value, guid, category): void

- **Parameters**

  | Name     | Type    | Description                                                                                                                 |
  |----------|---------|-----------------------------------------------------------------------------------------------------------------------------|
  | value    | boolean | A boolean indicating the busy state (true for busy, false for idle) with a particular guidID and category in consideration. |
  | guid     | string  | @@@                                                                                                                         |
  | category | EXECUTE | @@@                                                                                                                         |

  **Returns void**

  doesn't return anything

  **Description**

  Triggers the busy state for the transaction. All functions attached via attachBusy will be called with the specified boolean value,the uniqueID and the category for which busy indicator is triggered.

  This method is typically used to control busy indicators in the UI by broadcasting the current busy state.

  **Example**

      this.txn.fireBusy(true,"108761e115b3345e886e99b17ae8829e", "fireQuery");  // Triggers UI to show busy indicator
      this.txn.fireBusy(false,"108761e115b3345e886e99b17ae8829e", "fireQuery"); // Triggers UI to hide busy indicator

###### get\$BP

- get\$BP(): Promise\<EnvBP\>

- Can be used to get the current env bp details eg: bp_id, bp_type, tenant. This a read only data. Do not modify the data. It will be populated from env_bp entity from shared flavor with the entry which has env_bp.me = txn.\$USER.owning_bp (bp id). This will only be loaded if \$USER can be populated. If the env_bp data is not found, it will return empty object.

  **Returns Promise\<EnvBP\>**

  Environment bp object.

  **See**

  \$GLOBAL for transaction global variables.

  **Example**

      await this.txn.get$BP()
      let bp = txn.$BP.me;
      let bp_type  = txn.$BP.bp_type;

###### get\$Role

- get\$Role(): Promise\<EnvRole\>

- **Deprecated**

  use \$SYSTEM.roleID instead.

  Can be used to get the current application role details. This a read only data. Do not modify the data. It will be populated from env_role entity from shared flavor with the entry which has env_role.role_id = role by which the application is assigned to the user This will only be loaded in the client side. If the env_bp data is not found, it will return empty object.

  \<\>

  **Returns Promise\<EnvRole\>**

  Application role object.

  **See**

  \$GLOBAL for transaction global variables.

  **Example**

      let role = await this.txn.get$Role();
      let role_id = role.role_id; // MANAGER

###### get\$User

- get\$User(): Promise\<EnvUser\>

- Can be used to get the current env user details eg: user_id, owning_bp... This a read only data. Do not modify the data. It will be populated from env_user entity from shared flavor with the entry which has env_user.login_id = r_user_id (user id). If the env user data is not found, it will return empty object.

  **Returns Promise\<EnvUser\>**

  Environment user object.

  **See**

  - getUserID for getting the userID directly.
  - \$GLOBAL for transaction global variables.

  **Example**

      let user =  await this.txn.get$User();
      let user_id = user.login_id;
      let bo = user.owning_bp;

###### getChannelType

- getChannelType(): ChannelTypeNew

- Can be used to get the channel type for current executing transaction.

  **Returns ChannelTypeNew**

  returns the channel type.

  **Example**

      let channelType = this.txn.getChannelType();
      this.info("Channel Type:",channelType); //logging the channel type

###### getDirtyBOs

- getDirtyBOs(): IDirtyObject\[\]

- **Returns IDirtyObject\[\]**

  returns dirty root entities from the transaction.

  **Description**

  This method can be used to get the dirty root entities (BOs) in the transaction. This API will not return the dirty child entities.

  **See**

  - getDirtyEntities for getting dirty entities.
  - IDirtyObject for the structure of the dirty object.

  **Example**

      let dirtyBOs = this.txn.getDirtyBOs()
      this.info("Dirty Entities :", dirtyBOs.map(a=>a.entityname)); // Logging the dirty entities.

###### getDirtyEntities

- getDirtyEntities(): IDirtyObject\[\]

- **Returns IDirtyObject\[\]**

  returns all the dirty non-root entities from the transaction.

  **Description**

  This method can be used to get the non-root dirty objects in the transaction. This API will not return the dirty root entities.

  **See**

  - getDirtyBOs for getting dirty root entities.
  - IDirtyObject for the structure of the dirty object.

  **Example**

      let dirtyEntities = this.txn.getDirtyEntities()
      if(dirtyEntities.length>0)
      this.info("Transaction has dirty entities")

###### getExecutedQuery

- getExecutedQuery(queryid, saveQueryObj, flavor?): Promise\<KloEntitySet\<KloEntity\>\>

- **Parameters**

  | Name         | Type          | Attributes   | Description                                                                                                                                                                  |
  |--------------|---------------|--------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  | queryid      | string        |              | : query Name or entity name as string                                                                                                                                        |
  | saveQueryObj | SavedQueryObj |              | : saved query object can supplied here to the query params                                                                                                                   |
  | flavor       | string        | \<Optional\> | : flavor is an optional parameter, if the query / entity you are trying to get is not present in the current flavor. check \$SYSTEM for current executing flavor or version. |

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  returns KloEntitySet with result set.

  **Description**

  short hand for executing independent queries. This API comes handy when you want to execute a query and get result on a single line. Note:

  1.  If loadAll is not explicitly set to false, it will default the loadAll property to true.

  **See**

  - getQueryP getting query from transaction
  - executeP and executing the query from transaction

  **Example**

      txn.getExecutedQuery("d_ord_hdr", {
       networkMode:NetworkModes.ONLINE, // Query option networkMode
       loadAll:true, // Query options loadAll
       p_ord_id:myOrdKey // Filter condition of p_ord_id = myOrdKey
      });
      this will get the Query from current flavor and version, and execute it within this transaction.

###### getExternalURL

- getExternalURL(data): string

- **Parameters**

  | Name | Type     | Description |
  |------|----------|-------------|
  | data | IURIData | @@@         |

  **Returns string**

- getExternalURL(data): string

- **Parameters**

  | Name | Type   | Description |
  |------|--------|-------------|
  | data | string | @@@         |

  **Returns string**

###### getFlavorMetaDataQueryP

- getFlavorMetaDataQueryP(flavor, queryid, queryType): Promise\<KloQuery\<KloEntity\>\>

- FW Internal

  **Parameters**

  | Name      | Type      | Description |
  |-----------|-----------|-------------|
  | flavor    | string    | @@@         |
  | queryid   | string    | @@@         |
  | queryType | QueryType | @@@         |

  **Returns Promise\<KloQuery\<KloEntity\>\>**

###### getFlavorQueryP

- getFlavorQueryP(flavor, queryid): Promise\<KloQuery\<KloEntity\>\>

- **Parameters**

  | Name    | Type   | Description                           |
  |---------|--------|---------------------------------------|
  | flavor  | string | : Name of the flavor as string        |
  | queryid | string | : query Name or entity name as string |

  **Returns Promise\<KloQuery\<KloEntity\>\>**

  returns query instance.

  **Description**

  To get the query instance of given query name for a different flavor, call getFlavorQueryP method. Entity can also be used as a query without query modeling. Use entity name as Query name. Fetches data from a single or multiple entities within the same BO.

  **Example**

      let query = await txn.getFlavorQueryP("eam", "d_ord_hdr");
      let es = await query.executeP();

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

###### getLandscape

- getLandscape(): string

- Can be used to get the current executing landscape ID.

  **Returns string**

  returns the landscape ID.

  **Example**

      this.txn.getLandscape()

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

###### getMetaDataQueryP

- getMetaDataQueryP(queryid, queryType): Promise\<KloQuery\<KloEntity\>\>

- FW Internal

  **Parameters**

  | Name      | Type      | Description |
  |-----------|-----------|-------------|
  | queryid   | string    | @@@         |
  | queryType | QueryType | @@@         |

  **Returns Promise\<KloQuery\<KloEntity\>\>**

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

###### getParsedURLParams

- getParsedURLParams(qstring): any

- **Parameters**

  | Name    | Type   | Description                                                |
  |---------|--------|------------------------------------------------------------|
  | qstring | string | The query string portion of a URL (without the '?' prefix) |

  **Returns any**

  Object containing key-value pairs extracted from the query string

  **Description**

  Parses a URL query string into a JavaScript object with key-value pairs. This utility method is useful for processing HTTP query parameters in both client and server environments. The method handles URL decoding and converts the query string format into an easy-to-use object.

  **Example**

      // Parse query parameters from a URL
      let url = "https://dev.procifynow.com/node/EAM/core_fw_7-2-48/generateBuild?fv=app1_6-0-2&buildtype=devBuild";
      let queryString = url.split('?')[1]; // Extract the query string part
      let params = txn.getParsedURLParams(queryString);
      console.log(params); // {fv: 'app1_6-0-2', buildtype: 'devBuild'}

      // Access individual parameters
      console.log("Flavor version:", params.fv);
      console.log("Build type:", params.buildtype);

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

###### getPermissionId

- getPermissionId(entityname, action): string

- entityname=CR_ACC entityname=RD_ACC entityname=UP_ACC entityname=DL_ACC

  **Parameters**

  | Name       | Type            | Description |
  |------------|-----------------|-------------|
  | entityname | string          | @@@         |
  | action     | ENTITY_OPR_TYPE | @@@         |

  **Returns string**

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

  **Example**

      let query = await txn.getQueryP("d_ord_hdr");
      let es = await query.executeP();

###### getRootQuery

- getRootQuery(flavor, version): any

- FW internal

  method to get rootQuery from transaction.

  **Parameters**

  | Name    | Type   | Description |
  |---------|--------|-------------|
  | flavor  | string | @@@         |
  | version | string | @@@         |

  **Returns any**

###### getSharedQueryP

- getSharedQueryP(queryid): Promise\<KloQuery\<KloEntity\>\>

- **Parameters**

  | Name    | Type   | Description                           |
  |---------|--------|---------------------------------------|
  | queryid | string | : query Name or entity name as string |

  **Returns Promise\<KloQuery\<KloEntity\>\>**

  returns query instance

  **Description**

  To get aquery instance from shared flavor this method can be used.

  **Example**

      let query = await txn.getSharedQueryP('env_user');
      let es = await query.executeP();

###### getStatusOfAttachmentUploadsP

- getStatusOfAttachmentUploadsP(): Promise\<"COMPLETED" \| "INPROGRESS" \| "UNKNOWN"\>

- **Returns Promise\<"COMPLETED" \| "INPROGRESS" \| "UNKNOWN"\>**

  Returns "COMPLETED" if all attachments are uploaded, "INPROGRESS" if attachments are still uploading, "UNKNOWN" should never be returned in normal flow (only internal state)

  **Description**

  Checks the current status of all attachment uploads associated with entities in this transaction. This method validates once and updates the internal status variable without waiting. The status is cached in the transaction and can be retrieved multiple times. Non-attachment related errors are thrown immediately.

  **Since**

  fw_version 7.2

  **Throws**

  If non-attachment related errors occur during validation

  **Example**

      // Check current status of attachment uploads
      let status = await txn.getStatusOfAttachmentUploadsP();
      if (status === "COMPLETED") {
          await txn.commitP();
      } else if (status === "INPROGRESS") {
          sap.m.MessageToast.show("Please wait for attachments to finish uploading");
      }

  **Example**

      // With error handling for non-attachment errors
      try {
          let status = await txn.getStatusOfAttachmentUploadsP();
          if (status === "COMPLETED") {
              await txn.commitP();
              sap.m.MessageToast.show("Saved successfully with all attachments");
          }
      } catch (error) {
          // This will only catch non-attachment related errors
          sap.m.MessageBox.error("Failed to save: " + error.message);
      }

###### getTenant

- getTenant(): number

- Can be used to get the tenant ID.

  **Returns number**

  returns system's tenant ID.

  **Example**

      this.txn.getTenant()

###### getUserID

- getUserID(): string

- Can be used to get the user ID.

  **Returns string**

  returns the transaction User ID.

  **Example**

      let user = this.txn.getUserID()
      this.info("User ID:",user) //logging the user

###### getValueBag

- getValueBag(): {}

- **Returns {}**

  Object that can be used as a key-value store for temporary transaction data

  **Description**

  Gets the value bag object for storing temporary data during transaction execution. The value bag is a key-value storage that allows you to store any custom data during the transaction lifecycle. This data is local to the current environment and will not be transmitted between client and server. The value bag persists throughout the transaction and can be accessed by all operations within the same transaction.

  **Example**

      let valueBag = txn.getValueBag();
      valueBag.user = "PR001";
      valueBag.processedCount = 0;
      valueBag.tempCalculations = {total: 1000, tax: 100};

      // Later in the same transaction
      console.log("Current user:", valueBag.user);
      valueBag.processedCount++;

###### hasCRUDPermission

- hasCRUDPermission(entity_name, crud_access_type, r_user_id?, r_flavor?): Promise\<boolean\>

- **Parameters**

  | Name             | Type            | Attributes   | Description                                                                                                                                                                                                      |
  |------------------|-----------------|--------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  | entity_name      | string          |              | entity name                                                                                                                                                                                                      |
  | crud_access_type | ENTITY_OPR_TYPE |              | Expects ENTITY_OPR_TYPE (Example - ENTITY_OPR_TYPE.CREATE_ACCESS). import ENTITY_OPR_TYPE from KloEnums                                                                                                          |
  | r_user_id        | string          | \<Optional\> | user id for which user permissons should be checked                                                                                                                                                              |
  | r_flavor         | string          | \<Optional\> | flavor for which user permissons should be checked. If not provided, it takes current transaction's flavor. If used in client side , it will return true only in case the user is active user and has permission |

  **Returns Promise\<boolean\>**

  true or false

  **Description**

  This method can be used to check if a user has specific crud permission.

  **Example**

      await txn.hasCRUDPermisson("d_rwacs", ENTITY_OPR_TYPE.CREATE_ACCESS ,"vivek","rw_acs")
      //will return true / false

###### hasCRUDPermisson

- hasCRUDPermisson(entity_name, crud_access_type, r_user_id?, r_flavor?): Promise\<boolean\>

- **Deprecated**

  Due to method name correction await txn.hasCRUDPermisson("d_rwacs", ENTITY_OPR_TYPE.CREATE_ACCESS ,"vivek","rw_acs") //will return true / false

  \<\>

  **Parameters**

  | Name             | Type            | Attributes   | Description                                                                                                                                                                                                      |
  |------------------|-----------------|--------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  | entity_name      | string          |              | entity name                                                                                                                                                                                                      |
  | crud_access_type | ENTITY_OPR_TYPE |              | Expects ENTITY_OPR_TYPE (Example - ENTITY_OPR_TYPE.CREATE_ACCESS). import ENTITY_OPR_TYPE from KloEnums                                                                                                          |
  | r_user_id        | string          | \<Optional\> | user id for which user permissons should be checked                                                                                                                                                              |
  | r_flavor         | string          | \<Optional\> | flavor for which user permissons should be checked. If not provided, it takes current transaction's flavor. If used in client side , it will return true only in case the user is active user and has permission |

  **Returns Promise\<boolean\>**

  true or false

  **Description**

  This method can be used to check if a user has specific crud permission.

  **Example**

###### hasDirtyObjects

- hasDirtyObjects(): boolean

- **Returns boolean**

  True if there are any dirty objects in the transaction, false otherwise

  **Description**

  Checks whether the transaction contains any dirty (modified) objects. Dirty objects include entities that have been created, updated, or deleted but not yet committed to the database. This method is useful for determining if a transaction needs to be committed or if there are pending changes.

  **Example**

      let dirty = txn.hasDirtyObjects();
      if (dirty) {
          console.log("Transaction has uncommitted changes");
          await txn.commitP();
      } else {
          console.log("No changes to commit");
      }

  **See**

  - getDirtyEntities to get the list of dirty entities
  - getDirtyBOs to get the list of dirty business objects

###### hasPermission

- hasPermission(permission_id, r_user_id?, r_flavor?): Promise\<boolean\>

- **Parameters**

  | Name          | Type   | Attributes   | Description                                                                                                                                                                                                      |
  |---------------|--------|--------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  | permission_id | string |              | id of the permission                                                                                                                                                                                             |
  | r_user_id     | string | \<Optional\> | user id for which user permissons should be checked                                                                                                                                                              |
  | r_flavor      | string | \<Optional\> | flavor for which user permissons should be checked. If not provided, it takes current transaction's flavor. If used in client side , it will return true only in case the user is active user and has permission |

  **Returns Promise\<boolean\>**

  true or false

  **Description**

  This method can be used to check if a user has specific permission.

  **Example**

      await txn.hasPermission("CAN_APPROVE_NOTIFICATION","vivek","rw_acs")
      //will return true / false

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

###### massUpdate

- massUpdate(entityname, jsonArr, onlyValidate?, jsonDataStartingCount?, query?): Promise\<void \| string\[\] \| {}\>

- This method is used to validate and commit large data. This is used for excel upload feature.

  **Parameters**

  | Name                  | Type       | Default | Attributes   | Description                          |
  |-----------------------|------------|---------|--------------|--------------------------------------|
  | entityname            | string     |         |              | Entity to store the data.            |
  | jsonArr               | object\[\] |         |              | Array of json to validate and store. |
  | onlyValidate          | boolean    | true    |              | If true, it will only validate.      |
  | jsonDataStartingCount | number     | 0       |              | Index of the starting json.          |
  | query                 | any        |         | \<Optional\> | Query instance of the entity.        |

  **Returns Promise\<void \| string\[\] \| {}\>**

  Errors and JSON Object

###### performValidation

- performValidation(): Promise\<ValidationError\[\]\>

- **Returns Promise\<ValidationError\[\]\>**

  validation Errors

  **Description**

  performs validation on current transaction

###### publishDataChange

- publishDataChange(...args): void

- Use this to trigger data change event.

  **Parameters**

  | Name | Type    | Description |
  |------|---------|-------------|
  | args | any\[\] | @@@         |

  **Returns void**

###### recalculateUserAccessToken

- recalculateUserAccessToken(user_ids?, entityname?, flavor?, version?): Promise\<any\>

- **Parameters**

  | Name       | Type       | Attributes   | Description |
  |------------|------------|--------------|-------------|
  | user_ids   | string\[\] | \<Optional\> | @@@         |
  | entityname | string\[\] | \<Optional\> | @@@         |
  | flavor     | string     | \<Optional\> | @@@         |
  | version    | string     | \<Optional\> | @@@         |

  **Returns Promise\<any\>**

###### rollback

- rollback(): Promise\<boolean\>

- **Returns Promise\<boolean\>**

  **Description**

  removes the dirty objects from transactions and resets the state of the objects. Calling rollback will revert all the changes made in the transaction.

  **Example**

      await txn.rollback();

###### sendFWMessageForFCM

- sendFWMessageForFCM(obj, userId): Promise\<void\>

- **Parameters**

  | Name   | Type                      | Description |
  |--------|---------------------------|-------------|
  | obj    | EXTENDED_PARAMS_FOR_NOTIF | @@@         |
  | userId | any                       | @@@         |

  **Returns Promise\<void\>**

###### sendInstantNotification

- sendInstantNotification(template, entObject?, usersObject?, to_list?, cc_list?, ref_id?, params?): Promise\<NotificationBean\>

- sendInstantNotification is an API which can be used to send notification immediately. This can be used to send SMS, EMAIL and push notification for a given set of users with a template. sendInstantNotification should only be called on the server environment. This API will send a notification immediately. So, use sendInstantNotification for triggering notifications which are immediately required. Eg. OTP, Task Assignment,...

  Do not use for:

  1.  For triggering regular (non urgent) notifications. For adding the notification to queue to be sent, use addNotification
  2.  For tracking regular changes or logging. This is an expensive functionality.

  **Parameters**

  | Name        | Type             | Attributes   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
  |-------------|------------------|--------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  | template    | string           |              | notification template id of the template to be used for building message in this notification. Notification template can be crated using {elink notification editor documentation}.                                                                                                                                                                                                                                                                                                                                                                                                                                |
  | entObject   | KloEntity        | \<Optional\> | entObject is a entity object from which data can be used to replace the template variables.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
  | usersObject | any              | \<Optional\> | UserObject can be used to provide custom properties to the template which are not provided from the entObject. The same properties from entObject will be overridden by the userObject.                                                                                                                                                                                                                                                                                                                                                                                                                            |
  | to_list     | string\[\]       | \<Optional\> | to_list is an array of string (user_id / mobile number / email id) to which the notification has to be sent. If not provided the current env user will be taken. Email, mobile, and Endpoints of the user will be used from the user details fetched for the user_id. If email is disabled or template not present, all email ids in the list will be ignored. If SMS is disabled or template not present, all mobile numbers in the list will be ignored. mobile number / email address / Push notification endpoint is pulled from user id. If App is enabled, all the endpoints will get the push notification. |
  | cc_list     | string\[\]       | \<Optional\> | cc_list is only used for email.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
  | ref_id      | string           | \<Optional\> | @@@                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
  | params      | PARAMS_FOR_NOTIF | \<Optional\> | @@@                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |

  **Returns Promise\<NotificationBean\>**

  NotificationBean containing all the information regarding the triggered notification. The returned notification bean only contains the information regarding the triggered notification. Modifying it doesn't have any affect.

  **See**

  - addNotification for adding notifications to the process queue.
  - addNotification for the same API via event object.

  **Example**

      txn.addNotification("reportComplete", null, {reportid: "Age Report"}, ["user101", "user104"], ["user002"]);
      The example shows a notification triggered for template reportGenStatusUpdate
      Notification template: for EMAIL type.
      Report : <%=reportid%> is generated.

      The reportid from the userObject will be substituted and EMAIL will be sent with
      Report : Age Report is generated.
      TO: user101@email.com, user104@email.com
      CC: user02@email.com

###### setAsAITransaction

- setAsAITransaction(): void

- **Returns void**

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

###### trylock

- trylock(entityname, unlockduartion): Promise\<void\>

- **Parameters**

  | Name           | Type   | Description                                                                                                                                        |
  |----------------|--------|----------------------------------------------------------------------------------------------------------------------------------------------------|
  | entityname     | string | The name of the entity to lock                                                                                                                     |
  | unlockduartion | number | The duration in milliseconds for which the entity should remain locked. If not provided, the default duration from entity definition will be used. |

  **Returns Promise\<void\>**

  Promise that resolves when the lock is acquired successfully

  **Description**

  Attempts to acquire a lock on the specified entity to prevent concurrent modifications. This method implements pessimistic locking to ensure data consistency in multi-user environments. If a lock already exists for the entity in this transaction, the method returns without error.

  **Throws**

  Error if the lock cannot be acquired (e.g., entity is already locked by another transaction)

  **Example**

      // Lock an entity for 5 seconds
      await txn.trylock('m_entities', 5000);

      // Lock with default duration
      await txn.trylock('d_order', 10000);
      // Perform operations on the locked entity
      // Remember to unlock when done
      txn.unlock('d_order');

  **See**

  unlock to release the lock

###### unlock

- unlock(entityname): void

- **Parameters**

  | Name       | Type   | Description                                                                        |
  |------------|--------|------------------------------------------------------------------------------------|
  | entityname | string | The name of the entity to unlock, which must match the entity name used in trylock |

  **Returns void**

  **Description**

  Releases the lock on the specified entity that was previously acquired using trylock. This method should be called to free up the entity for other transactions once the protected operations are complete. If no lock exists for the entity, the method returns without error.

  **Example**

      // Acquire lock, perform operations, then release lock
      await txn.trylock('d_order', 10000);
      try {
          let order = await txn.loadEntityP('d_order', 'ORD123');
          order.status = 'PROCESSED';
          await txn.commitP();
      } finally {
          txn.unlock('d_order'); // Always unlock in finally block
      }

  **See**

  trylock to acquire the lock

###### upsertEntityByUniqueKeyP

- upsertEntityByUniqueKeyP(entityname, entityJson, deepClone?, mappingRule?): Promise\<KloEntity\>

- **Parameters**

  | Name        | Type       | Attributes   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
  |-------------|------------|--------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  | entityname  | string     |              | name of the entity for which the new object has to be created / updated.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
  | entityJson  | any        |              | valid JSON Representation of Entity or Entity object itself. Object representation can be partial but should contain all the primary fields and unique fields mandatorily. When JSON / Entity is provided, the property value is looked up, if the property exists, it is copied. Primary key with ID series is ignored. If a non root entity is created, primary keys of parent entity should be provided in the JSON itself. If object belonging to different entity is provided, copying one property with another property can be achieved with mappingRule parameter. All the fields marked internal ID series are populated. All the fields with default values are populated with default values. |
  | deepClone   | boolean    | \<Optional\> | whether to copy the relation data of the entity recursively. Entity can have relation to other entities who can have relation with more entities and so on. Thus, when a KloEntity object is provided as entityJson param, it will recursively load all the relations and create in the new entity object. JSON as entityJSON is also supported with deepClone as long as the properties and relations are properly provided.                                                                                                                                                                                                                                                                            |
  | mappingRule | string\[\] | \<Optional\> | mappingRule is an optional property which can be used for mapping property and relations of a different JSON or entity object. check MappingRules for more information on mapping rules. mappingRule will only be applicable if it is create condition, not update condition.                                                                                                                                                                                                                                                                                                                                                                                                                            |

  **Returns Promise\<KloEntity\>**

  newly created / existing updated entity object

  **Description**

  This method creates a new entity object if not already present. If data is present with same unique fields, it will update the other fields. and returns the newly created / updated entity object KloEntity. If there are duplicate data in DB for the key it will throw duplicate data error. Users can specify the properties data while creating / updating the object. Similarly, All cases for the createEntityP will be applicable for this method. Note, upsert is expensive method as the data is pulled from database to confirm whether the entity object exists with the unique key. Thus, only use upsertEntityP if you want to update if already present and not create all the time.

  **See**

  - upsertEntityByUniqueKeyP for using the same method in KloEntitySet instance.
  - createEntityP for creating entity instead of upsert.

  **Throws**

  KloError instance.

  **Example**

      let ent_1 = await txn.upsertEntityByUniqueKeyP("d_no_hdr"); // newly entity object is created for d_no_hdr entity.
      ent_1.short_text = "upsertEntityByUniqueKeyP API demo";

      let ent_2 = await txn.upsertEntityByUniqueKeyP("d_no_hdr", {
       short_text: "upsertEntityByUniqueKeyP API demo",
       description:"This object is created for transaction.upsertEntityByUniqueKeyP API demo."
      }); // short_text and description is provided in the entityJson object.

      let ent_3 = await txn.upsertEntityByUniqueKeyP("d_no_hdr", {
       short_text: "upsertEntityByUniqueKeyP API demo",
       description:"This object is created for transaction.upsertEntityByUniqueKeyP API demo.",
       item: [
           {"itemid": 1, "count": 45},
           {"itemid": 1, "count": 45, reason: "Item is used for some purpose."}
       ]
      }, true ) // deep clone is provided as true, this will copy the value for entity object of d_no_hdr and also creates entity in item relation with values provided.
      // 2nd parameter entityJson can be both JSON object and entity object.

      let ent_4 = await txn.upsertEntityByUniqueKeyP("d_no_work_order", {
       short_description: "upsertEntityByUniqueKeyP API demo",
       description:"This object is created for transaction.upsertEntityByUniqueKeyP API demo.",
       orders: [
           {"itemid": 1, "nos": 45},
           {"itemid": 1, "nos": 45, reason: "Item is used for some purpose."}
           ]
       },
       true, // deep clone
       [ // mapping rule
           "short_description:short_text", // short_description will be copied form short_text
           "item:orders",
           "item/count:orders/nos"
       ]);

###### upsertEntityP

- upsertEntityP(entityname, entityJson, deepClone?, mappingRule?): Promise\<KloEntity\>

- **Parameters**

  | Name        | Type       | Attributes   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
  |-------------|------------|--------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  | entityname  | string     |              | name of the entity for which the new object has to be created / updated.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
  | entityJson  | any        |              | valid JSON Representation of Entity or Entity object itself. Object representation can be partial but should contain all the primary fields mandatorily. When JSON / Entity is provided, the property value is looked up, if the property exists, it is copied. Primary key with ID series is ignored. If a non root entity is created, primary keys of parent entity should be provided in the JSON itself. If object belonging to different entity is provided, copying one property with another property can be achieved with mappingRule parameter. All the fields marked internal ID series are populated. All the fields with default values are populated with default values. |
  | deepClone   | boolean    | \<Optional\> | whether to copy the relation data of the entity recursively. Entity can have relation to other entities who can have relation with more entities and so on. Thus, when a KloEntity object is provided as entityJson param, it will recursively load all the relations and create in the new entity object. JSON as entityJSON is also supported with deepClone as long as the properties and relations are properly provided.                                                                                                                                                                                                                                                          |
  | mappingRule | string\[\] | \<Optional\> | mappingRule is an optional property which can be used for mapping property and relations of a different JSON or entity object. check MappingRules for more information on mapping rules. mappingRule will only be applicable if it is create condition, not update condition.                                                                                                                                                                                                                                                                                                                                                                                                          |

  **Returns Promise\<KloEntity\>**

  newly created / existing updated entity object

  **Description**

  This method creates a new entity object if not already present. If data is present with same primary fields, it will update the other fields. and returns the newly created / updated entity object KloEntity. Users can specify the properties data while creating / updating the object. Similarly, All cases for the createEntityP will be applicable for this method. Note, upsert is expensive method as the data is pulled from database to confirm whether the entity object exists with the unique key. Thus, only use upsertEntityP if you want to update if already present and not create all the time.

  **See**

  - loEntitySet.upsertEntityP for using the same method in KloEntitySet instance.
  - createEntityP for creating entity instead of upsert.

  **Throws**

  KloError instance.

  **Example**

      let ent_1 = await txn.upsertEntityP("d_no_hdr"); // newly entity object is created for d_no_hdr entity.
      ent_1.short_text = "upsertEntityP API demo";

      let ent_2 = await txn.upsertEntityP("d_no_hdr", {
       short_text: "upsertEntityP API demo",
       description:"This object is created for transaction.upsertEntityP API demo."
      }); // short_text and description is provided in the entityJson object.

      let ent_3 = await txn.upsertEntityP("d_no_hdr", {
       short_text: "upsertEntityP API demo",
       description:"This object is created for transaction.upsertEntityP API demo.",
       item: [
           {"itemid": 1, "count": 45},
           {"itemid": 1, "count": 45, reason: "Item is used for some purpose."}
       ]
      }, true ) // deep clone is provided as true, this will copy the value for entity object of d_no_hdr and also creates entity in item relation with values provided.
      // 2nd parameter entityJson can be both JSON object and entity object.

      let ent_4 = await txn.upsertEntityP("d_no_work_order", {
       short_description: "upsertEntityP API demo",
       description:"This object is created for transaction.upsertEntityP API demo.",
       orders: [
           {"itemid": 1, "nos": 45},
           {"itemid": 1, "nos": 45, reason: "Item is used for some purpose."}
           ]
       },
       true, // deep clone
       [ // mapping rule
           "short_description:short_text", // short_description will be copied form short_text
           "item:orders",
           "item/count:orders/nos"
       ]);

###### validateP

- validateP(): Promise\<any\>

- **Returns Promise\<any\>**

  **Description**

  Performs as save on all the operations except DB Commit.

  **Throws**

  **Example**

      await txn.validateP();

###### waitForAttachmentUploadsP

- waitForAttachmentUploadsP(): Promise\<"COMPLETED"\>

- **Returns Promise\<"COMPLETED"\>**

  Returns "COMPLETED" when all attachments are uploaded

  **Description**

  Waits indefinitely for all attachment uploads associated with entities in this transaction to complete. This method polls the attachment upload status every 500ms until all attachments finish uploading. The internal status variable is updated throughout the polling process. Non-attachment related errors are thrown immediately.

  **Since**

  fw_version 7.2

  **Throws**

  If non-attachment related errors occur during validation

  **Example**

      // Wait indefinitely for attachments to complete before saving
      await txn.waitForAttachmentUploadsP();
      await txn.commitP();

  **Example**

      // With error handling for non-attachment errors
      try {
          await txn.waitForAttachmentUploadsP();
          await txn.commitP();
          sap.m.MessageToast.show("Saved successfully with all attachments");
      } catch (error) {
          // This will only catch non-attachment related errors
          sap.m.MessageBox.error("Failed to save: " + error.message);
      }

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

###### createTransaction

- createTransaction(flavor, r?): Promise\<KloTransaction\>

- FW Internal

  **Parameters**

  | Name   | Type    | Attributes   | Description |
  |--------|---------|--------------|-------------|
  | flavor | string  |              | @@@         |
  | r      | ReqData | \<Optional\> | @@@         |

  **Returns Promise\<KloTransaction\>**

  creates a new transaction for a given flavor and request data and returns it.

###### getModularObject

- getModularObject(moduleType): KloObject

- **Parameters**

  | Name       | Type       | Description |
  |------------|------------|-------------|
  | moduleType | ModuleType | @@@         |

  **Returns KloObject**

  Inherited from KloObject.getModularObject
