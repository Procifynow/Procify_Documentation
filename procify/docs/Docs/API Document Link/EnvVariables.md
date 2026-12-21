---
sidebar_position: 11
sidebar_label: "EnvVariables"
title: "PROCIFY API: EnvVariables"
toc_max_heading_level: 3
---

# PROCIFY API: EnvVariables

## Classes

### Class EnvBP

**Classdesc**

Base class which is extended by all the interactable objects

**Version**

6.0

**Since**

6.0

**Todo**

##### Constructors

###### constructor

- new EnvBP(rawData, myIndex, em, stub?): EnvBP

- FW Internal

  **Parameters**

  | Name    | Type          | Attributes   | Description |
  |---------|---------------|--------------|-------------|
  | rawData | {}            |              | @@@         |
  | myIndex | number        |              | @@@         |
  | em      | EntityManager |              | @@@         |
  | stub    | EntityImpl    | \<Optional\> | @@@         |

  **Returns EnvBP**

  Inherited from KloEntity.constructor

##### Properties

| Name            | Type         | Default        | Attributes   | Description                  |
|-----------------|--------------|----------------|--------------|------------------------------|
| bp_type         | string       |                |              | BP type of the bp            |
| me              | string       |                |              | BPID of the Business partner |
| moduleNamespace | string       | "KloObject"    |              | @@@                          |
| moduletype      | ModuleType   | ModuleType.BOL |              | @@@                          |
| proxyset        | KloEntitySet |                | \<Optional\> | @@@                          |
| r               | @@@          |                | @@@          |                              |
| systemFields    | @@@          |                | @@@          |                              |
| EMPTY_STRING    | string       | ""             |              | @@@                          |

##### Accessors

###### admVersion

- get admVersion(): string

- **Returns string**

  returns current adm version

  **Description**

  get current adm version

  **Example**

      let admVer = object.admVersion; //object is an instance of kloObject

  Inherited from KloEntity.admVersion

###### coreFwVersion

- get coreFwVersion(): string

- **Returns string**

  returns current coreFw version

  **Description**

  get current coreFw version

  **Example**

      let coreFwVer = object.coreFwVersion; //object is an instance of kloObject

  Inherited from KloEntity.coreFwVersion

###### currentLandscape

- get currentLandscape(): string

- **Returns string**

  returns current landscape

  **Description**

  get current landscape

  **Example**

      let currentLandscape = object.currentLandscape; //object is an instance of kloObject

  Inherited from KloEntity.currentLandscape

###### docid

- get docid(): string

- **Returns string**

  Inherited from KloEntity.docid

- set docid(new_value): void

- **Parameters**

  | Name      | Type   | Description         |
  |-----------|--------|---------------------|
  | new_value | string | value for the docid |

  **Returns void**

  Inherited from KloEntity.docid

###### errors

- get errors(): ValidationError\[\]

- return the error collected during the validation. This will not trigger the validation. OnValidate should be used to trigger the validation. Validation Errors can be pushed to this collection from the OnValidate method or from the basic validation. Will be an empty array if validation is not triggered.

  **Returns ValidationError\[\]**

  Array of validation errors.

  **Example**

      let err = entity.errors; // returns error collection
      if(err.length)
         console.error(err);

  Inherited from KloEntity.errors

###### iamProxy

- get iamProxy(): boolean

- **Returns boolean**

  true;

  **Description**

  This method can be used to check whether the object is an entity object or not.

  **Example**

      if(entity.iamProxy) //returns true when object is an entity object
                   entity.validateP();

  Inherited from KloEntity.iamProxy

###### isDeleted

- get isDeleted(): boolean

- **Returns boolean**

  Returns true if the entity is deleted, otherwise false.

  **Description**

  use this function to find the deleted state of the object

  **Since**

  5.0

  **See**

  - isDirty
  - isDeleted
  - isLoaded

  **Example**

      let flag = entity.isDeleted; // returns entity is deleted or not
      if(flag)
        console.log("Entity is Deleted")

  Inherited from KloEntity.isDeleted

###### isDirty

- get isDirty(): boolean

- **Returns boolean**

  Returns true if the entity is in a dirty state(New, Modified, Deleted), otherwise false.

  **Description**

  is a bindable property. use it to find the dirty state of the object

  **Since**

  5.0

  **See**

  - isNew
  - isDeleted
  - isLoaded

  **Example**

      let flag = entity.isDirty; // returns if the entity is dirty or not
      if(flag)
           entity.refreshP()

  Inherited from KloEntity.isDirty

###### isLoaded

- get isLoaded(): boolean

- **Returns boolean**

  Returns true if the entity is newly created and not yet saved. otherwise false.

  **Description**

  use this function to find the new state of the object

  **Since**

  5.0

  **See**

  - isDirty
  - isDeleted NOT IMPLEMENTED !!!

  Inherited from KloEntity.isLoaded

###### isNew

- get isNew(): boolean

- **Returns boolean**

  Returns true if the entity is newly created and not yet saved, otherwise false.

  **Description**

  use this function to find the new state of the object

  **Since**

  5.0

  **See**

  - isDirty
  - isDeleted
  - isLoaded

  **Example**

      let flag = entity.isNew; // returns entity is new or not
      if(flag)
        console.log("Entity is newly created")

  Inherited from KloEntity.isNew

###### isdeleted

- get isdeleted(): Boolean

- **Returns Boolean**

  Inherited from KloEntity.isdeleted

- set isdeleted(new_value): void

- **Parameters**

  | Name      | Type    | Description |
  |-----------|---------|-------------|
  | new_value | Boolean | @@@         |

  **Returns void**

  Inherited from KloEntity.isdeleted

###### kloBaseVersion

- get kloBaseVersion(): string

- **Returns string**

  returns current kloBase version

  **Description**

  get current kloBase version

  **Example**

      let kloBaseVer = object.kloBaseVersion; //object is an instance of kloObject

  Inherited from KloEntity.kloBaseVersion

###### operatingFlavor

- get operatingFlavor(): string

- FW Internal

  **Returns string**

  Inherited from KloEntity.operatingFlavor

###### operatingFlavorVersion

- get operatingFlavorVersion(): string

- FW Internal

  **Returns string**

  Inherited from KloEntity.operatingFlavorVersion

###### requestid

- get requestid(): string

- FW Internal

  **Returns string**

  Inherited from KloEntity.requestid

###### riskyLogParams

- get riskyLogParams(): \[: string, : string, : string\]

- FW Internal

  **Returns \[: string, : string, : string\]**

  Inherited from KloEntity.riskyLogParams

###### s_created_by

- get s_created_by(): string

- **Returns string**

  Inherited from KloEntity.s_created_by

- set s_created_by(new_value): void

- **Parameters**

  | Name      | Type   | Description |
  |-----------|--------|-------------|
  | new_value | string | @@@         |

  **Returns void**

  Inherited from KloEntity.s_created_by

###### s_created_by_vh

- get s_created_by_vh(): KloValueHelp

- **Returns KloValueHelp**

  Inherited from KloEntity.s_created_by_vh

###### s_created_on

- get s_created_on(): Date

- **Returns Date**

  Inherited from KloEntity.s_created_on

- set s_created_on(new_value): void

- **Parameters**

  | Name      | Type | Description |
  |-----------|------|-------------|
  | new_value | Date | @@@         |

  **Returns void**

  Inherited from KloEntity.s_created_on

###### s_modified_by

- get s_modified_by(): string

- **Returns string**

  Inherited from KloEntity.s_modified_by

- set s_modified_by(new_value): void

- **Parameters**

  | Name      | Type   | Description |
  |-----------|--------|-------------|
  | new_value | string | @@@         |

  **Returns void**

  Inherited from KloEntity.s_modified_by

###### s_modified_by_vh

- get s_modified_by_vh(): KloValueHelp

- **Returns KloValueHelp**

  Inherited from KloEntity.s_modified_by_vh

###### s_modified_on

- get s_modified_on(): Date

- **Returns Date**

  Inherited from KloEntity.s_modified_on

- set s_modified_on(new_value): void

- **Parameters**

  | Name      | Type | Description |
  |-----------|------|-------------|
  | new_value | Date | @@@         |

  **Returns void**

  Inherited from KloEntity.s_modified_on

###### s_status

- get s_status(): string

- **Returns string**

  Inherited from KloEntity.s_status

- set s_status(new_value): void

- **Parameters**

  | Name      | Type   | Description |
  |-----------|--------|-------------|
  | new_value | string | @@@         |

  **Returns void**

  Inherited from KloEntity.s_status

###### s_status_custom

- get s_status_custom(): string

- **Returns string**

  Inherited from KloEntity.s_status_custom

- set s_status_custom(new_value): void

- **Parameters**

  | Name      | Type   | Description |
  |-----------|--------|-------------|
  | new_value | string | @@@         |

  **Returns void**

  Inherited from KloEntity.s_status_custom

###### s_status_group

- get s_status_group(): string

- **Returns string**

  Inherited from KloEntity.s_status_group

- set s_status_group(new_value): void

- **Parameters**

  | Name      | Type   | Description |
  |-----------|--------|-------------|
  | new_value | string | @@@         |

  **Returns void**

  Inherited from KloEntity.s_status_group

###### s_status_group_vh

- get s_status_group_vh(): KloValueHelp

- **Returns KloValueHelp**

  Inherited from KloEntity.s_status_group_vh

###### s_status_vh

- get s_status_vh(): KloValueHelp

- **Returns KloValueHelp**

  Inherited from KloEntity.s_status_vh

###### sharedVersion

- get sharedVersion(): string

- **Returns string**

  returns shared version

  **Description**

  get current shared version

  **Example**

      let sharedVer = object.sharedVersion; //object is an instance of kloObject

  Inherited from KloEntity.sharedVersion

###### statusConfig

- get statusConfig(): any

- **Returns any**

  Inherited from KloEntity.statusConfig

###### tokenHandler

- get tokenHandler(): TokenHandler

- **Returns TokenHandler**

  Inherited from KloEntity.tokenHandler

###### txn

- get txn(): KloTransaction

- **Returns KloTransaction**

  KloTransaction instance associated with entity object

  **Description**

  returns the KloTransaction associated with entity object

  **See**

  KloTransaction

  **Example**

      let txn = ent.txn;
      txn.hasDirtyObjects();

  Inherited from KloEntity.txn

###### admVersion

- get admVersion(): string

- **Returns string**

  returns current adm version

  **Description**

  get current adm version

  **Example**

      let admVer = object.admVersion; //object is an instance of kloObject

  Inherited from KloEntity.admVersion

###### coreFwVersion

- get coreFwVersion(): string

- **Returns string**

  returns current coreFw version

  **Description**

  get current coreFw version

  **Example**

      let coreFwVer = object.coreFwVersion; //object is an instance of kloObject

  Inherited from KloEntity.coreFwVersion

###### kloBaseVersion

- get kloBaseVersion(): string

- **Returns string**

  returns current kloBase version

  **Description**

  get current kloBase version

  **Example**

      let kloBaseVer = object.kloBaseVersion; //object is an instance of kloObject

  Inherited from KloEntity.kloBaseVersion

###### landscape

- get landscape(): string

- **Returns string**

  returns current landscape

  **Description**

  get current landscape

  **Example**

      let landscape = object.landscape; //object is an instance of kloObject

  Inherited from KloEntity.landscape

###### sharedVersion

- get sharedVersion(): string

- **Returns string**

  returns current shared version

  **Description**

  get current shared version

  **Example**

      let sharedVer = object.sharedVersion; //object is an instance of kloObject

  Inherited from KloEntity.sharedVersion

##### Methods

###### OnValidate

- OnValidate(): Promise\<any\>

- This method is can be overridden in entity file to write custom logic for validation of entity object. While overriding this method, validate the entity, if any validation failed, push the error to the errors array. ValidationError object should be used to push the error to the errors array. ValidationError constructor takes the following parameters - entity object, property name, error code, error message and error type.

  **Returns Promise\<any\>**

  nothing. This method is not expected to return anything.

  **Example**

      public async OnValidate(): Promise<any> {
       if(this.description == 'haha')
           this.errors.push(new ValidationError(this, "description","ERR_CODE", "Funny description not allowed", ErrorType.ERROR));
      }

  Inherited from KloEntity.OnValidate

###### archiveLocal

- archiveLocal(): Promise\<void\>

- **Returns Promise\<void\>**

  doesn't return anything

  **Description**

  removed the entity from local data storage. When called archiveLocal on an entity object it will delete the entity data from the local device.

  **See**

  getEntityInfo

  **Example**

      console.log(entityset.length) // 10
      await entityset[0].archiveLocal(); // deletes the entity data from local device
      entityset = await q.executeP();
      console.log(entityset.length) // 9

  Inherited from KloEntity.archiveLocal

###### changedNetworkModeP

- changedNetworkModeP(newNetworkMode): Promise\<void\>

- new netwok mode, txn commit will follow the new mode for this BO instance. by default follows the origin network mode. e.g. get the Oderhdrs using online query and change the mode to offline. changed Order with lineItems data will go to device db.

  **Parameters**

  | Name           | Type         | Description                                                                                                        |
  |----------------|--------------|--------------------------------------------------------------------------------------------------------------------|
  | newNetworkMode | NetworkModes | this will be the new updated network mode for this BO instance. This will override all the networkmode set before. |

  **Returns Promise\<void\>**

  **Example**

      await entity.changedNetworkModeP(NetworkModes.ONLINE); // changes the network mode to online

  Inherited from KloEntity.changedNetworkModeP

###### deleteP

- deleteP(): Promise\<void\>

- **Returns Promise\<void\>**

  , on promise resolve does not returns anything.

  **Description**

  This deletes the entity, all the primary children also will be deleted recursively till the leaf node, removes from the entity set it belongs (loaded from) to. If it is a new entity this will be simply discarded, else and delete action is performed on DB/batch and the registered rules will be executed for ON_DELETE. All cascade deletions will go as one message per BO. This will mark is_deleted flag TRUE on message exchange so that it is deleted from server and other devices.

  **See**

  dirtyState returns DirtyState.DELETED or -1 for deleted obejct.

  **Example**

      await entity.deleteP(); // entity -> entity of an entity set

  Inherited from KloEntity.deleteP

###### dirtyState

- dirtyState(): DirtyState

- **Returns DirtyState**

  DirtyState

  **Description**

  Returns the dirty state of the entity. NEW : Entity is new and no set has happened NOT_MODIFIED: Entity is not dirty NOT_MODIFIED_IN_WRITESET : in writeset but not modified, but one one of the children is modified or created MODIFIED_IN_WRITESET : modified and in writeset NEW_IN_WRITESET : New entity present in writeset DELETE : Deleted and in writeset

  **Example**

      let state = entity.dirtyState(); // returns the dirty state of entity
        console.log("Entity is " + state)

  Inherited from KloEntity.dirtyState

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

  Inherited from KloEntity.error

###### fetch

- fetch(): Promise\<EnvBP\>

- **Returns Promise\<EnvBP\>**

  returns its own stub data

  **Description**

  this method can be used to load all the properties of the entity object. If entity query is fired with loadAll as false, only primay key will be loaded. Other properties will be loaded onDemand. For immediate access to the other properties, use fetch on the entity object.

  **Example**

      let q=await transaction.getQueryP('d_customers')
      let entityset = await q.executeP()
      console.log(entityset[0].first_name) // undefined
      await entityset[0].fetch(); // will fetch all its data
      console.log(entityset[0].first_name) // Smith

  Inherited from KloEntity.fetch

###### fetchConfig

- fetchConfig(): Promise\<any\>

- **Returns Promise\<any\>**

  the config data of the entity

  **Description**

  this method can be used to load the config data of the entity.

  **Example**

      await entity.fetchConfig(); // returns config data of the entity

  Inherited from KloEntity.fetchConfig

###### fetchStatusConfig

- fetchStatusConfig(): Promise\<any\>

- this method can be used to load the status config data of the entity.

  **Returns Promise\<any\>**

  the status config data of the entity

  **Example**

      await entity.fetchStatusConfig(); // returns status config of the entity

  Inherited from KloEntity.fetchStatusConfig

###### fromP

- fromP(): Promise\<Object\>

- **Returns Promise\<Object\>**

  FromObject which is json representation / snapshot of old object.

  **Description**

  ‘from’ state of an entity is captured during the entity load. It returns the current loaded state of that object. FromObject will have only the properties of the current entity, that means to get the from state of a child relation entity you have to navigate till that entity object and call from. It returns FromEntity object. Transient properties, Relations and entity APIs are not accessible.

  **Example**

      console.log(entity.short_text); // "Old short text".
      entity.short_text = "New short text";
      console.log(entity.short_text); // "New short text"
      let old_data = await entity.fromP(); // returns snapshot of old object
      console.log(old_data.short_text); // "Old short text"

  Inherited from KloEntity.fromP

###### g

- g(entityProperty, type): any

- FW Internal

  **Parameters**

  | Name           | Type   | Description |
  |----------------|--------|-------------|
  | entityProperty | string | @@@         |
  | type           | String | @@@         |

  **Returns any**

  Inherited from KloEntity.g

###### generateAcsTokens

- generateAcsTokens(): Promise\<string\[\]\>

- **Returns Promise\<string\[\]\>**

  Inherited from KloEntity.generateAcsTokens

###### getAccessToken

- getAccessToken(acs_id, customData?): Promise\<string\>

- **Parameters**

  | Name       | Type   | Attributes   | Description |
  |------------|--------|--------------|-------------|
  | acs_id     | string |              | @@@         |
  | customData | any    | \<Optional\> | @@@         |

  **Returns Promise\<string\>**

  Inherited from KloEntity.getAccessToken

###### getAccessTokenIfChanged

- getAccessTokenIfChanged(): Promise\<string\[\]\>

- If access token re-calculation is needed, the updated access token list will be returned. If not, null will be returned.

  **Returns Promise\<string\[\]\>**

  Inherited from KloEntity.getAccessTokenIfChanged

###### getActualQueryPropertyName

- getActualQueryPropertyName(sQueryProperty): string

- **Parameters**

  | Name           | Type   | Description       |
  |----------------|--------|-------------------|
  | sQueryProperty | string | query property id |

  **Returns string**

  **Description**

  reutrns actual property name without attached operators

  **Example**

      let actualPropName = entity.getActualQueryPropertyName("customer_id_LIKE"); // entity -> entity from an entity set
               console.log(actualPropName); // actualPropName : "customer_id"

  Inherited from KloEntity.getActualQueryPropertyName

###### getDBselection

- getDBselection(): DbSelection

- FW Internal

  **Returns DbSelection**

  Inherited from KloEntity.getDBselection

###### getEntityInfo

- getEntityInfo(): m_entities

- **Returns m_entities**

  info entity instance (metadata) representing this entity. Info Object also follows the entity rules.

  **Description**

  This method returns the entity info of the entity object.

  **Example**

      entity.getEntityInfo(); // returns entity metadata

  Inherited from KloEntity.getEntityInfo

###### getEntityName

- getEntityName(): string

- **Returns string**

  , the string entity name as per infoObject. This name is also used by class to represent entity and in database for table name.

  **Description**

  use this method to get the entity name of the entity object.

  **Example**

      entity.getEntityName(); // returns entity name of the entity

  Inherited from KloEntity.getEntityName

###### getEntityUniqueKey

- getEntityUniqueKey(jsonData?): string

- **Parameters**

  | Name     | Type | Attributes   | Description                  |
  |----------|------|--------------|------------------------------|
  | jsonData | any  | \<Optional\> | the json data of the entity. |

  **Returns string**

  the unique key of the entity object.

  **Description**

  This method can be used to get the unique key of the entity object.

  **Example**

      entity.getEntityUniqueKey(entity._mystub._d); //jsonData is the entity data. It returns the entity unique key.
               entity.getEntityUniqueKey(); // returns the entity unique key default

  Inherited from KloEntity.getEntityUniqueKey

###### getEntityUniqueKeyFields

- getEntityUniqueKeyFields(): string\[\]

- Dummy method.

  **Returns string\[\]**

  Inherited from KloEntity.getEntityUniqueKeyFields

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

  Inherited from KloEntity.getFlavorVersionFromFv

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

  Inherited from KloEntity.getFlavorVersionFromFvid

###### getHeaders

- getHeaders(): Promise\<IMessageV4Header\>

- Retrieves the message header for the entity. If entity is not dirty it returns null.

  **Returns Promise\<IMessageV4Header\>**

  The message header object if dirty, otherwise null.

  **Example**

      const header = await entity.getHeaders();
      if (header.src_app == this.txn.$SYSTEM.flavor) {
        // Logic for messages originating from the same app
      }

  Inherited from KloEntity.getHeaders

###### getJSON

- getJSON(deep, addDeleted?, addArchieved?): Promise\<Object\>

- **Parameters**

  | Name         | Type    | Attributes   | Description                                          |
  |--------------|---------|--------------|------------------------------------------------------|
  | deep         | boolean |              | whether to include relations also in the JSON object |
  | addDeleted   | boolean | \<Optional\> | to add deleted data in JSON                          |
  | addArchieved | boolean | \<Optional\> | to add archived data in JSON                         |

  **Returns Promise\<Object\>**

  , loads all the primary relations and returns the nested json.

  **Description**

  This API returns entity data as a JSON object

  **Example**

      entity.getJSON(true, true, true); // returns JSON data of the entity

  Inherited from KloEntity.getJSON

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

  Inherited from KloEntity.getMajorVerFromFv

###### getMarkerFormat

- getMarkerFormat(): {  
      marker_color: string;  
      marker_icon: string;  
      pin: boolean;  
      pin_color: string;  
  }

- **Returns {     marker_color: string;     marker_icon: string;     pin: boolean;     pin_color: string; }**

  marker format.

  - **marker_color: string**

  - **marker_icon: string**

  - **pin: boolean**

  - **pin_color: string**

  **Description**

  this method can be overriden in the entity file to write custom logic for location APIs.

  Inherited from KloEntity.getMarkerFormat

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

  Inherited from KloEntity.getMinorFvFromFv

###### getOriginalDataP

- getOriginalDataP(): Promise\<Object\>

- **Returns Promise\<Object\>**

  Inherited from KloEntity.getOriginalDataP

###### getParentEntityP

- getParentEntityP(): Promise\<KloEntity\>

- **Returns Promise\<KloEntity\>**

  parent entity, returns null if called on root entity or if the parent could not be found. Or entityInstance.parent returns KloEntitySet containing parent entity. if using parent as relation, parent may not be there to start with it will appear only of check model update.

  **Description**

  This method can be used to get the parent entity of the current entity. If it is a root entity, it will return null. Also returns null if the parent entity could not be resolved (e.g. the entered parent key does not exist). //PR0073

  **Jeeva**

  14AUG2026 PROC-28266

  **Example**

      let order = await order_item.getParentEntityP(); // returns parent entity object of the current entity
      order?.customer_id; // Accessing the parent property (customer_id) from the parent entity (order)

  Inherited from KloEntity.getParentEntityP

###### getParentEntityUniqueKey

- getParentEntityUniqueKey(): string

- This method returns the unique key of the parent entity object.

  **Returns string**

  the key of the parent entity object.

  Inherited from KloEntity.getParentEntityUniqueKey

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

  Inherited from KloEntity.getParsedFv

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

  Inherited from KloEntity.getParsedFvid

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

  Inherited from KloEntity.getParsedVersionsFromFv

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

  Inherited from KloEntity.getPatchVerFromFv

###### getPropertyTypes

- getPropertyTypes(infoname, propertyid): Promise\<m_propertytype\>

- **Parameters**

  | Name       | Type   | Description                                                                  |
  |------------|--------|------------------------------------------------------------------------------|
  | infoname   | string | It accepts both entity and query name                                        |
  | propertyid | string | entity property id or query property id for which property type is required. |

  **Returns Promise\<m_propertytype\>**

  It returns an instance of m_propertytype which is assigned to the provided property

  **Description**

  Property type defines the type and size of data that a property can have. Multiple properties can have a single property type. This function returns the propertytype belonging to that particular entity or query property

  **Example**

      let pt = await entity.getPropertyTypes("d_customers","customer_id"); //entity -> entity from an entity set
               console.log(pt.r_domain); //this will give domain of the property, similary can use property type to get more info

  Inherited from KloEntity.getPropertyTypes

###### getPropertyTypesBatch

- getPropertyTypesBatch(infoname, propertyIds): Promise\<Map\<string, m_propertytype\>\>

- **Parameters**

  | Name        | Type       | Description                                                                     |
  |-------------|------------|---------------------------------------------------------------------------------|
  | infoname    | string     | It accepts both entity and query name                                           |
  | propertyIds | string\[\] | entity property ids or query property ids for which property types are required |

  **Returns Promise\<Map\<string, m_propertytype\>\>**

  a Map from each requested propertyid to its resolved m_propertytype (or {} if unresolved)

  **Description**

  Batch variant of getPropertyTypes for when property types are needed for many propertyids of the *same* infoname at once (e.g. every schema field of a record being validated).

  Inherited from KloEntity.getPropertyTypesBatch

###### getQuery

- getQuery(): KloQuery\<KloEntity\>

- **Returns KloQuery\<KloEntity\>**

  KloQuery instance.

  **Description**

  To get the query instance of given query name, call getQueryP method. Entity can also be used as a query without query modeling. Use entity name as Query name. Fetches data from a single or multiple entities within the same BO.

  **Example**

      let q = entity.getQuery(); // returns query instance

  Inherited from KloEntity.getQuery

###### getQueryName

- getQueryName(): string

- **Returns string**

  String representing the query name/identifier used to load this entity

  **Description**

  Gets the query name that was used to load this entity instance. This method returns the identifier of the query that fetched this entity from the database.

  **Example**

      let queryName = entity.getQueryName();
      console.log("Entity loaded using query:", queryName); // e.g., "d_order", "q_customer_lookup"

  **See**

  getEntityName to get the entity name

  Inherited from KloEntity.getQueryName

###### getRootP

- getRootP(): Promise\<KloEntity\>

- **Returns Promise\<KloEntity\>**

  , root entity, may be current object, may be parent or .... root entity represents the bo.

  **Description**

  This method returns the root entity object. Difference between root entity object and parent entity object is that, A root entity will have child entities. All child entities will have same root, where as on child entity can be a parent of other entity.

  **Example**

      let root = entity.getRootP(); // returns root entity object
      console.log(root.id) // ID001

  Inherited from KloEntity.getRootP

###### getTransaction

- getTransaction(): KloTransaction

- **Returns KloTransaction**

  KloTransaction instance associated with entity object

  **Description**

  returns the KloTransaction associated with entity object

  **See**

  - KloTransaction
  - txn for a shorthand getter for this function.

  **Example**

      let txn = ent.getTransaction();
      txn.hasDirtyObjects();

  Inherited from KloEntity.getTransaction

###### getUiPropertyType

- getUiPropertyType(infoname, propertyid): Promise\<m_propertytype\>

- **Parameters**

  | Name       | Type   | Description                                                                  |
  |------------|--------|------------------------------------------------------------------------------|
  | infoname   | string | It accepts both entity and query name                                        |
  | propertyid | string | entity property id or query property id for which property type is required. |

  **Returns Promise\<m_propertytype\>**

  It returns an instance of m_propertytype

  **Description**

  Property type defines the type and size of data that a property can have. Multiple properties can have a single property type. This function returns the propertytype belonging to that particular property Function To be used by UI or Bol Editor only

  **Example**

      let pt = await entity.getUiPropertyType("d_customers","customer_id_LIKE"); //entity -> entity from an entity set
               console.log(pt.r_domain); //this will give domain of the property, similary can use property type to get more info

  Inherited from KloEntity.getUiPropertyType

###### getUniqueEntityUniqueKey

- getUniqueEntityUniqueKey(jsonData?): string

- **Parameters**

  | Name     | Type | Attributes   | Description                  |
  |----------|------|--------------|------------------------------|
  | jsonData | any  | \<Optional\> | the json data of the entity. |

  **Returns string**

  the concatenated unique key of the entity object.

  **Description**

  This method can be used to get the concatenated unique key of the entity object.

  **Example**

      entity.getUniqueEntityUniqueKey(entity._mystub._d); //jsonData is the entity data. It returns the concatenated unique key.
               entity.getUniqueEntityUniqueKey(); // returns the concatenated entity unique key default

  Inherited from KloEntity.getUniqueEntityUniqueKey

###### getUniqueEntityUniqueKeyFields

- getUniqueEntityUniqueKeyFields(): string\[\]

- **Returns string\[\]**

  the unique properties array of the entity object.

  **Description**

  This method can be used to get the unique properties array of the entity object.

  **Example**

      entity.getUniqueEntityUniqueKeyFields(); // returns the unique properties array

  Inherited from KloEntity.getUniqueEntityUniqueKeyFields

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

  Inherited from KloEntity.info

###### loadAllIdSeries

- loadAllIdSeries(): Promise\<void\>

- **Returns Promise\<void\>**

  doesn't return anything.

  **Description**

  this method generates id series for entityproperties which has id series assigned to them. If the property is already populated, it will be ignored

  **Example**

      console.log(entity.id) // null
      await entity.loadAllIdSeries(); // loads all ID Series
      console.log(entity.id) // ID001

  Inherited from KloEntity.loadAllIdSeries

###### onAccessTokenCalculate

- onAccessTokenCalculate(tokenHandler): Promise\<void\>

- Should only gets called in the server side, Only query, calculations logics and token updation should be done in this function. Create, Update, Delete operations should not be performed in this function, cannot use, addEndpoint or sendInstantNotification.

  **Parameters**

  | Name         | Type         | Description |
  |--------------|--------------|-------------|
  | tokenHandler | TokenHandler | @@@         |

  **Returns Promise\<void\>**

  Inherited from KloEntity.onAccessTokenCalculate

###### onAfterCreate

- onAfterCreate(): Promise\<any\>

- **Returns Promise\<any\>**

  **Description**

  This method is called after the entity is created. Whenever an entity object is newly created, this method defined in that entity is called. This method can be used to write logics that are to be executed after the entity is created.

  **Example**

      public async onAfterCreate() : Promise<any> {
                   //some logic to execute after create
               }

  Inherited from KloEntity.onAfterCreate

###### onDelete

- onDelete(): Promise\<any\>

- **Returns Promise\<any\>**

  **Description This**

  method is called after the entity is deleted. Whenever an existing entity object is deleted, this method defined in that entity is called. This method can be used to write logics that are to be executed after the entity is deleted.

  **Example**

      public async onDelete() : Promise<any> {
                   //some logic to execute after delete
               }

  Inherited from KloEntity.onDelete

###### recalculateAccessTokens

- recalculateAccessTokens(): Promise\<void\>

- **Returns Promise\<void\>**

  Inherited from KloEntity.recalculateAccessTokens

###### refreshP

- refreshP(entityRefreshConfig, forceState?): Promise\<void\>

- **Parameters**

  | Name                | Type                           | Default | Description                                                                                                                                                                                                                                                                                                                     |
  |---------------------|--------------------------------|---------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  | entityRefreshConfig | boolean \| entityRefreshConfig |         | {matchcontent : {true or false, if true matches data from DB} , relationbehavior : \[{ relationstype : {"primary", "aggregate", "association"}, relationnames: "rel1,rel2,rel3/rel3_1", matchcontent : {true or false, if true matches data from DB}, rows : {true or false, if true matches data from DB for new entries} }\]} |
  | forceState          | boolean                        | false   | forceState is used with deep true, if true refreshes the relations even if no entity in the entity set is dirty. default is false                                                                                                                                                                                               |

  **Returns Promise\<void\>**

  promise. Promise does not retrun anything on resolve.

  **Description**

  deepRefresh = false : Refreshes the entity instance back to the DB state. Remove the entity from KloTransaction / writeSet. A modified entity instance dirty state is cleared. A newly created entity instance is marked deleted. A deleted entity is restored back. They also appear or disappear in the entity set where they were part of. Behaviour will be as per the network mode. deepRefresh:True : Deep refresh cascades the refresh on aggregate relation on entity set and on child entity to nth level. Deleted entity will be restored at the end of entity set.

  **Example**

      await entity.refreshP({matchcontent : true , 
                                   relationbehavior : [{
                                    relationstype : "primary",
                                    relationnames: "rel1,rel2,rel3/rel3_1",
                                    matchcontent : true,
                                    rows : true
                                  }]}, true);

  Inherited from KloEntity.refreshP

###### s

- s(entityProperty, new_value, type, resteStatus?, isPrimary?, isIDSeries?, precision?): KloEntity

- FW Internal

  **Parameters**

  | Name           | Type              | Default | Attributes   | Description |
  |----------------|-------------------|---------|--------------|-------------|
  | entityProperty | string            |         |              | @@@         |
  | new_value      | any               |         |              | @@@         |
  | type           | String            |         |              | @@@         |
  | resteStatus    | boolean           | false   |              | @@@         |
  | isPrimary      | number \| boolean | false   |              | @@@         |
  | isIDSeries     | boolean           | false   |              | @@@         |
  | precision      | number            |         | \<Optional\> | @@@         |

  **Returns KloEntity**

  Inherited from KloEntity.s

###### setLocalChange

- setLocalChange(val): void

- **Parameters**

  | Name | Type    | Description                                                                    |
  |------|---------|--------------------------------------------------------------------------------|
  | val  | boolean | If true, doesn’t create message to server. The changes will be in device only. |

  **Returns void**

  doesn't return anything

  **Description**

  On Client for OFFLINE network mode it will not inform the server about changes during save. Flag is applied only on the this instance and does not reset by itself.

  **Default**

      false

  **Example**

      entity.setLocalChange(true); // will not inform server about the changes
               entity.setLocalChange(false); // will inform server about the changes

  Inherited from KloEntity.setLocalChange

###### skipPersistance

- skipPersistance(): Promise\<void\>

- **Returns Promise\<void\>**

  doesn't return anything

  **Description**

  Call this method to skip the persistance of the entity. When committing the transaction The entity object's changes if any, will not be committed to the database.

  **Example**

      console.log(entity.description) // description
      entity.description = "New Description"
      await entity.skipPersistance(); // will skip the persistance of this entity by transaction
      await transaction.commitP();
      entity = await q.executeP()
      console.log(entity.description) // description

  Inherited from KloEntity.skipPersistance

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

  Inherited from KloEntity.throw

###### toLoadVhProp

- toLoadVhProp(prop): boolean

- **Parameters**

  | Name | Type   | Description                                                         |
  |------|--------|---------------------------------------------------------------------|
  | prop | string | The property name for which to check value help loading requirement |

  **Returns boolean**

  Boolean indicating whether VH suggestions need to be loaded

  **Description**

  Checks whether the value help (VH) property suggestions need to be loaded. This method determines if the value help cache has sufficient data or needs to fetch more suggestions. It returns true if suggestions need to be loaded, false if cache has enough data.

  **Example**

      let needsLoading = entity.toLoadVhProp("customer_id");
      if (needsLoading) {
          console.log("Loading VH suggestions for customer_id");
      }
      @private

  Inherited from KloEntity.toLoadVhProp

###### toString

- toString(): string

- **Returns string**

  , This returns a valid Stringified JSON object of an entity data, if no data then it returns "no data yet!". be careful object might not be loaded or part loaded. please ensure the pagination and selective select behavior before using it.

  **Description**

  This can be used to get the stringified JSON of the entity object, if no data present or data is null or undefined it returns "no data yet!".

  **Example**

      entity.toString(); // returns stringified form of mystub data
      Output: '{"breakdown":1,"created_by":"COMMUSER","created_on":1712043153000,"equi_desc":"Auxiliary Pump-PE-V6-41.","k_notif_id":"M100100301",}'

  Inherited from KloEntity.toString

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

  Inherited from KloEntity.trace

###### triggerAcsTokenCallBackIfRequired

- triggerAcsTokenCallBackIfRequired(): Promise\<any\>

- **Returns Promise\<any\>**

  Inherited from KloEntity.triggerAcsTokenCallBackIfRequired

###### validateP

- validateP(): Promise\<ValidationError\[\]\>

- This method is used to validate the entity object. This method will trigger the basic validation and OnValidate method.

  **Returns Promise\<ValidationError\[\]\>**

  an array of validation errors which are found in the entity object.

  **Example**

      let validationErrors = await entity.validateP(); // validates the entity object
      if(validationErrors.length)
         console.error(validationErrors);

  Inherited from KloEntity.validateP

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

  Inherited from KloEntity.warn

###### getAccessTokensForUsers

- getAccessTokensForUsers(txn, flavor, version, userAppRoleMap, accessTokenHelper): Promise\<EntityAccessTokenCallbackReturnType\>

- **Parameters**

  | Name | Type | Description |
  |---|---|---|
  | txn | KloTransaction | @@@ |
  | flavor | string | @@@ |
  | version | string | @@@ |
  | userAppRoleMap | — | @@@ |
  | accessTokenHelper | AccessTokenHelper | @@@ |

  **Returns Promise\<EntityAccessTokenCallbackReturnType\>**

  Inherited from KloEntity.getAccessTokensForUsers

###### getModularObject

- getModularObject(moduleType): KloObject

- **Parameters**

  | Name       | Type       | Description |
  |------------|------------|-------------|
  | moduleType | ModuleType | @@@         |

  **Returns KloObject**

  Inherited from KloEntity.getModularObject

### Class EnvGlobal

##### Constructors

###### constructor

- new EnvGlobal(): EnvGlobal

- **Returns EnvGlobal**

### Class EnvRole

##### Constructors

###### constructor

- new EnvRole(): EnvRole

- **Returns EnvRole**

  Inherited from RoleConfigProxy.constructor

##### Properties

| Name    | Type   | Description                  |
|---------|--------|------------------------------|
| role_id | string | Application role of the user |

##### Accessors

###### iamProxy

- get iamProxy(): boolean

- **Returns boolean**

  Inherited from RoleConfigProxy.iamProxy

##### Methods

###### fetch

- fetch(): Promise\<RoleConfigProxy\>

- **Returns Promise\<RoleConfigProxy\>**

  Inherited from RoleConfigProxy.fetch

###### getStatusFromCustom

- getStatusFromCustom(proxy, custom_status, txn): Promise\<string\>

- **Parameters**

  | Name          | Type           | Description |
  |---------------|----------------|-------------|
  | proxy         | KloEntity      | @@@         |
  | custom_status | string         | @@@         |
  | txn           | KloTransaction | @@@         |

  **Returns Promise\<string\>**

  Inherited from RoleConfigProxy.getStatusFromCustom

### Class EnvSystem

##### Constructors

###### constructor

- new EnvSystem(txn, r, sharedFlavorVersion?, messageid?, refMessageID?, enableStackTrace?): EnvSystem

- **Parameters**

  | Name                | Type                 | Attributes   | Description |
  |---------------------|----------------------|--------------|-------------|
  | txn                 | KloTransaction       |              | @@@         |
  | r                   | EnvSystem \| ReqData |              | @@@         |
  | sharedFlavorVersion | string               | \<Optional\> | @@@         |
  | messageid           | string               | \<Optional\> | @@@         |
  | refMessageID        | string               | \<Optional\> | @@@         |
  | enableStackTrace    | boolean              | \<Optional\> | @@@         |

  **Returns EnvSystem**

##### Properties

| Name                | Type           | Default | Attributes   | Description                                                                                                                                                                                                                                                                                                                                                 |
|---------------------|----------------|---------|--------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| account             | string         |         |              | @@@                                                                                                                                                                                                                                                                                                                                                         |
| channelType         | ChannelTypeNew |         |              | this only reflects the origin of the KloTransaction as ChannelType                                                                                                                                                                                                                                                                                          |
| enableStackTrace    | boolean        |         | \<Optional\> | @@@                                                                                                                                                                                                                                                                                                                                                         |
| endPoints           | any            |         |              | @@@                                                                                                                                                                                                                                                                                                                                                         |
| endpointid          | string         |         |              | Endpoint ID for the current transaction. If request is coming from any client. The endpoint id provided in the header will be filled. When the transaction is created for message processing from middleware, source_ep of the message will be set to this endpoint ID. When transaction is created in server for activities like scheduler it will be null |
| flavor              | string         |         |              | Flavor of transaction                                                                                                                                                                                                                                                                                                                                       |
| isMiddleware        | boolean        | false   |              | @@@                                                                                                                                                                                                                                                                                                                                                         |
| isScheduler         | boolean        |         | \<Optional\> | Flag to show whether this transaction is from scheduler or not.                                                                                                                                                                                                                                                                                             |
| landscape           | string         |         |              | Current working landscape                                                                                                                                                                                                                                                                                                                                   |
| r_is_external       | number         |         | \<Optional\> | Whether the current flavor/version is external (read-only) or writable                                                                                                                                                                                                                                                                                      |
| r_role_group        | Number         |         |              | @@@                                                                                                                                                                                                                                                                                                                                                         |
| refMessageID        | string         | ""      |              | @@@                                                                                                                                                                                                                                                                                                                                                         |
| requestid           | string         |         | \<Optional\> | @@@                                                                                                                                                                                                                                                                                                                                                         |
| roleID              | string         |         |              | Application role of the user                                                                                                                                                                                                                                                                                                                                |
| sharedFlavorVersion | string         |         |              | @@@                                                                                                                                                                                                                                                                                                                                                         |
| storeVarObj         | any            |         | @@@          |                                                                                                                                                                                                                                                                                                                                                             |
| storeVarProxy       | any            |         |              | @@@                                                                                                                                                                                                                                                                                                                                                         |
| tenantID            | number         |         |              | @@@                                                                                                                                                                                                                                                                                                                                                         |
| txnExpiry           | number         |         | \<Optional\> | This is expriy of transaction. It is used in scheduler.                                                                                                                                                                                                                                                                                                     |
| userID              | string         |         |              | user id of the current transaction                                                                                                                                                                                                                                                                                                                          |
| version             | string         |         |              | Flavor version of transaction                                                                                                                                                                                                                                                                                                                               |

##### Accessors

###### appVars

- get appVars(): any

- **Returns any**

  Proxy object for application variables

  **Description**

  Gets the application variables proxy object for storing custom application data. This allows you to store and retrieve custom variables that persist across the application session. Variables are stored in a proxy object that synchronizes with the global application state.

  **Example**

      // Set a custom variable
      envSystem.appVars.customFlag = true;
      envSystem.appVars.userPreference = "dark_mode";

      // Get a custom variable
      let flag = envSystem.appVars.customFlag;
      console.log("Custom flag:", flag);

###### date

- get date(): Date

- Gets the current date and time.

  **Returns Date**

  A new Date instance representing the moment this property is accessed.

  **Example**

      let envSystem = txn.$SYSTEM;
      const date = envSystem.date;

###### now

- get now(): number

- **Returns number**

  Current timestamp in milliseconds

  **Description**

  This method gets the current timestamp in milliseconds since epoch. Alias for the today property - both return the exact same value.

  **Example**

      let envSystem = txn.$SYSTEM;
      let currentTime = envSystem.now;
      let timeInSeconds = Math.floor(currentTime / 1000);

  **See**

  today for the same functionality

###### today

- get today(): number

- **Returns number**

  Current timestamp in milliseconds

  **Description**

  This method gets the current timestamp in milliseconds since epoch. Use this property to get the present date/time for calculations and comparisons.

  **Example**

      let currentTime = envSystem.today;
      console.log("Current timestamp:", currentTime);

  **See**

  now for the same functionality

###### txn

- get txn(): KloTransaction

- **Returns KloTransaction**

  The KloTransaction instance for this environment

  **Description**

  Property to access the KloTransaction instance associated with the current environment system. This provides direct access to the transaction without calling a method.

  **Example**

      let transaction = envSystem.txn;
      await transaction.commitP();

  **See**

  getTransaction for method-based access to the same transaction

##### Methods

###### getTransaction

- getTransaction(): KloTransaction

- **Returns KloTransaction**

  The KloTransaction instance for this environment

  **Description**

  Gets the KloTransaction instance associated with the current environment system. This is the same transaction object that was passed during EnvSystem initialization.

  **Example**

      let transaction = envSystem.getTransaction();
      let entities = await transaction.getQueryP("d_order");

  **See**

  txn for property-based access to the same transaction

### Class EnvUser

**Classdesc**

Base class which is extended by all the interactable objects

**Version**

6.0

**Since**

6.0

**Todo**

##### Constructors

###### constructor

- new EnvUser(rawData, myIndex, em, stub?): EnvUser

- FW Internal

  **Parameters**

  | Name    | Type          | Attributes   | Description |
  |---------|---------------|--------------|-------------|
  | rawData | {}            |              | @@@         |
  | myIndex | number        |              | @@@         |
  | em      | EntityManager |              | @@@         |
  | stub    | EntityImpl    | \<Optional\> | @@@         |

  **Returns EnvUser**

  Inherited from KloEntity.constructor

##### Properties

| Name            | Type         | Default        | Attributes   | Description                   |
|-----------------|--------------|----------------|--------------|-------------------------------|
| login_id        | string       |                |              | User id of the logged in user |
| moduleNamespace | string       | "KloObject"    |              | @@@                           |
| moduletype      | ModuleType   | ModuleType.BOL |              | @@@                           |
| owning_bp       | string       |                |              | BP Id of the user             |
| profile_name    | string       |                |              | @@@                           |
| proxyset        | KloEntitySet |                | \<Optional\> | @@@                           |
| r               | @@@          |                | @@@          |                               |
| systemFields    | @@@          |                | @@@          |                               |
| EMPTY_STRING    | string       | ""             |              | @@@                           |

##### Accessors

###### admVersion

- get admVersion(): string

- **Returns string**

  returns current adm version

  **Description**

  get current adm version

  **Example**

      let admVer = object.admVersion; //object is an instance of kloObject

  Inherited from KloEntity.admVersion

###### coreFwVersion

- get coreFwVersion(): string

- **Returns string**

  returns current coreFw version

  **Description**

  get current coreFw version

  **Example**

      let coreFwVer = object.coreFwVersion; //object is an instance of kloObject

  Inherited from KloEntity.coreFwVersion

###### currentLandscape

- get currentLandscape(): string

- **Returns string**

  returns current landscape

  **Description**

  get current landscape

  **Example**

      let currentLandscape = object.currentLandscape; //object is an instance of kloObject

  Inherited from KloEntity.currentLandscape

###### docid

- get docid(): string

- **Returns string**

  Inherited from KloEntity.docid

- set docid(new_value): void

- **Parameters**

  | Name      | Type   | Description         |
  |-----------|--------|---------------------|
  | new_value | string | value for the docid |

  **Returns void**

  Inherited from KloEntity.docid

###### errors

- get errors(): ValidationError\[\]

- return the error collected during the validation. This will not trigger the validation. OnValidate should be used to trigger the validation. Validation Errors can be pushed to this collection from the OnValidate method or from the basic validation. Will be an empty array if validation is not triggered.

  **Returns ValidationError\[\]**

  Array of validation errors.

  **Example**

      let err = entity.errors; // returns error collection
      if(err.length)
         console.error(err);

  Inherited from KloEntity.errors

###### iamProxy

- get iamProxy(): boolean

- **Returns boolean**

  true;

  **Description**

  This method can be used to check whether the object is an entity object or not.

  **Example**

      if(entity.iamProxy) //returns true when object is an entity object
                   entity.validateP();

  Inherited from KloEntity.iamProxy

###### isDeleted

- get isDeleted(): boolean

- **Returns boolean**

  Returns true if the entity is deleted, otherwise false.

  **Description**

  use this function to find the deleted state of the object

  **Since**

  5.0

  **See**

  - isDirty
  - isDeleted
  - isLoaded

  **Example**

      let flag = entity.isDeleted; // returns entity is deleted or not
      if(flag)
        console.log("Entity is Deleted")

  Inherited from KloEntity.isDeleted

###### isDirty

- get isDirty(): boolean

- **Returns boolean**

  Returns true if the entity is in a dirty state(New, Modified, Deleted), otherwise false.

  **Description**

  is a bindable property. use it to find the dirty state of the object

  **Since**

  5.0

  **See**

  - isNew
  - isDeleted
  - isLoaded

  **Example**

      let flag = entity.isDirty; // returns if the entity is dirty or not
      if(flag)
           entity.refreshP()

  Inherited from KloEntity.isDirty

###### isLoaded

- get isLoaded(): boolean

- **Returns boolean**

  Returns true if the entity is newly created and not yet saved. otherwise false.

  **Description**

  use this function to find the new state of the object

  **Since**

  5.0

  **See**

  - isDirty
  - isDeleted NOT IMPLEMENTED !!!

  Inherited from KloEntity.isLoaded

###### isNew

- get isNew(): boolean

- **Returns boolean**

  Returns true if the entity is newly created and not yet saved, otherwise false.

  **Description**

  use this function to find the new state of the object

  **Since**

  5.0

  **See**

  - isDirty
  - isDeleted
  - isLoaded

  **Example**

      let flag = entity.isNew; // returns entity is new or not
      if(flag)
        console.log("Entity is newly created")

  Inherited from KloEntity.isNew

###### isdeleted

- get isdeleted(): Boolean

- **Returns Boolean**

  Inherited from KloEntity.isdeleted

- set isdeleted(new_value): void

- **Parameters**

  | Name      | Type    | Description |
  |-----------|---------|-------------|
  | new_value | Boolean | @@@         |

  **Returns void**

  Inherited from KloEntity.isdeleted

###### kloBaseVersion

- get kloBaseVersion(): string

- **Returns string**

  returns current kloBase version

  **Description**

  get current kloBase version

  **Example**

      let kloBaseVer = object.kloBaseVersion; //object is an instance of kloObject

  Inherited from KloEntity.kloBaseVersion

###### operatingFlavor

- get operatingFlavor(): string

- FW Internal

  **Returns string**

  Inherited from KloEntity.operatingFlavor

###### operatingFlavorVersion

- get operatingFlavorVersion(): string

- FW Internal

  **Returns string**

  Inherited from KloEntity.operatingFlavorVersion

###### requestid

- get requestid(): string

- FW Internal

  **Returns string**

  Inherited from KloEntity.requestid

###### riskyLogParams

- get riskyLogParams(): \[: string, : string, : string\]

- FW Internal

  **Returns \[: string, : string, : string\]**

  Inherited from KloEntity.riskyLogParams

###### s_created_by

- get s_created_by(): string

- **Returns string**

  Inherited from KloEntity.s_created_by

- set s_created_by(new_value): void

- **Parameters**

  | Name      | Type   | Description |
  |-----------|--------|-------------|
  | new_value | string | @@@         |

  **Returns void**

  Inherited from KloEntity.s_created_by

###### s_created_by_vh

- get s_created_by_vh(): KloValueHelp

- **Returns KloValueHelp**

  Inherited from KloEntity.s_created_by_vh

###### s_created_on

- get s_created_on(): Date

- **Returns Date**

  Inherited from KloEntity.s_created_on

- set s_created_on(new_value): void

- **Parameters**

  | Name      | Type | Description |
  |-----------|------|-------------|
  | new_value | Date | @@@         |

  **Returns void**

  Inherited from KloEntity.s_created_on

###### s_modified_by

- get s_modified_by(): string

- **Returns string**

  Inherited from KloEntity.s_modified_by

- set s_modified_by(new_value): void

- **Parameters**

  | Name      | Type   | Description |
  |-----------|--------|-------------|
  | new_value | string | @@@         |

  **Returns void**

  Inherited from KloEntity.s_modified_by

###### s_modified_by_vh

- get s_modified_by_vh(): KloValueHelp

- **Returns KloValueHelp**

  Inherited from KloEntity.s_modified_by_vh

###### s_modified_on

- get s_modified_on(): Date

- **Returns Date**

  Inherited from KloEntity.s_modified_on

- set s_modified_on(new_value): void

- **Parameters**

  | Name      | Type | Description |
  |-----------|------|-------------|
  | new_value | Date | @@@         |

  **Returns void**

  Inherited from KloEntity.s_modified_on

###### s_status

- get s_status(): string

- **Returns string**

  Inherited from KloEntity.s_status

- set s_status(new_value): void

- **Parameters**

  | Name      | Type   | Description |
  |-----------|--------|-------------|
  | new_value | string | @@@         |

  **Returns void**

  Inherited from KloEntity.s_status

###### s_status_custom

- get s_status_custom(): string

- **Returns string**

  Inherited from KloEntity.s_status_custom

- set s_status_custom(new_value): void

- **Parameters**

  | Name      | Type   | Description |
  |-----------|--------|-------------|
  | new_value | string | @@@         |

  **Returns void**

  Inherited from KloEntity.s_status_custom

###### s_status_group

- get s_status_group(): string

- **Returns string**

  Inherited from KloEntity.s_status_group

- set s_status_group(new_value): void

- **Parameters**

  | Name      | Type   | Description |
  |-----------|--------|-------------|
  | new_value | string | @@@         |

  **Returns void**

  Inherited from KloEntity.s_status_group

###### s_status_group_vh

- get s_status_group_vh(): KloValueHelp

- **Returns KloValueHelp**

  Inherited from KloEntity.s_status_group_vh

###### s_status_vh

- get s_status_vh(): KloValueHelp

- **Returns KloValueHelp**

  Inherited from KloEntity.s_status_vh

###### sharedVersion

- get sharedVersion(): string

- **Returns string**

  returns shared version

  **Description**

  get current shared version

  **Example**

      let sharedVer = object.sharedVersion; //object is an instance of kloObject

  Inherited from KloEntity.sharedVersion

###### statusConfig

- get statusConfig(): any

- **Returns any**

  Inherited from KloEntity.statusConfig

###### tokenHandler

- get tokenHandler(): TokenHandler

- **Returns TokenHandler**

  Inherited from KloEntity.tokenHandler

###### txn

- get txn(): KloTransaction

- **Returns KloTransaction**

  KloTransaction instance associated with entity object

  **Description**

  returns the KloTransaction associated with entity object

  **See**

  KloTransaction

  **Example**

      let txn = ent.txn;
      txn.hasDirtyObjects();

  Inherited from KloEntity.txn

###### admVersion

- get admVersion(): string

- **Returns string**

  returns current adm version

  **Description**

  get current adm version

  **Example**

      let admVer = object.admVersion; //object is an instance of kloObject

  Inherited from KloEntity.admVersion

###### coreFwVersion

- get coreFwVersion(): string

- **Returns string**

  returns current coreFw version

  **Description**

  get current coreFw version

  **Example**

      let coreFwVer = object.coreFwVersion; //object is an instance of kloObject

  Inherited from KloEntity.coreFwVersion

###### kloBaseVersion

- get kloBaseVersion(): string

- **Returns string**

  returns current kloBase version

  **Description**

  get current kloBase version

  **Example**

      let kloBaseVer = object.kloBaseVersion; //object is an instance of kloObject

  Inherited from KloEntity.kloBaseVersion

###### landscape

- get landscape(): string

- **Returns string**

  returns current landscape

  **Description**

  get current landscape

  **Example**

      let landscape = object.landscape; //object is an instance of kloObject

  Inherited from KloEntity.landscape

###### sharedVersion

- get sharedVersion(): string

- **Returns string**

  returns current shared version

  **Description**

  get current shared version

  **Example**

      let sharedVer = object.sharedVersion; //object is an instance of kloObject

  Inherited from KloEntity.sharedVersion

##### Methods

###### OnValidate

- OnValidate(): Promise\<any\>

- This method is can be overridden in entity file to write custom logic for validation of entity object. While overriding this method, validate the entity, if any validation failed, push the error to the errors array. ValidationError object should be used to push the error to the errors array. ValidationError constructor takes the following parameters - entity object, property name, error code, error message and error type.

  **Returns Promise\<any\>**

  nothing. This method is not expected to return anything.

  **Example**

      public async OnValidate(): Promise<any> {
       if(this.description == 'haha')
           this.errors.push(new ValidationError(this, "description","ERR_CODE", "Funny description not allowed", ErrorType.ERROR));
      }

  Inherited from KloEntity.OnValidate

###### archiveLocal

- archiveLocal(): Promise\<void\>

- **Returns Promise\<void\>**

  doesn't return anything

  **Description**

  removed the entity from local data storage. When called archiveLocal on an entity object it will delete the entity data from the local device.

  **See**

  getEntityInfo

  **Example**

      console.log(entityset.length) // 10
      await entityset[0].archiveLocal(); // deletes the entity data from local device
      entityset = await q.executeP();
      console.log(entityset.length) // 9

  Inherited from KloEntity.archiveLocal

###### changedNetworkModeP

- changedNetworkModeP(newNetworkMode): Promise\<void\>

- new netwok mode, txn commit will follow the new mode for this BO instance. by default follows the origin network mode. e.g. get the Oderhdrs using online query and change the mode to offline. changed Order with lineItems data will go to device db.

  **Parameters**

  | Name           | Type         | Description                                                                                                        |
  |----------------|--------------|--------------------------------------------------------------------------------------------------------------------|
  | newNetworkMode | NetworkModes | this will be the new updated network mode for this BO instance. This will override all the networkmode set before. |

  **Returns Promise\<void\>**

  **Example**

      await entity.changedNetworkModeP(NetworkModes.ONLINE); // changes the network mode to online

  Inherited from KloEntity.changedNetworkModeP

###### deleteP

- deleteP(): Promise\<void\>

- **Returns Promise\<void\>**

  , on promise resolve does not returns anything.

  **Description**

  This deletes the entity, all the primary children also will be deleted recursively till the leaf node, removes from the entity set it belongs (loaded from) to. If it is a new entity this will be simply discarded, else and delete action is performed on DB/batch and the registered rules will be executed for ON_DELETE. All cascade deletions will go as one message per BO. This will mark is_deleted flag TRUE on message exchange so that it is deleted from server and other devices.

  **See**

  dirtyState returns DirtyState.DELETED or -1 for deleted obejct.

  **Example**

      await entity.deleteP(); // entity -> entity of an entity set

  Inherited from KloEntity.deleteP

###### dirtyState

- dirtyState(): DirtyState

- **Returns DirtyState**

  DirtyState

  **Description**

  Returns the dirty state of the entity. NEW : Entity is new and no set has happened NOT_MODIFIED: Entity is not dirty NOT_MODIFIED_IN_WRITESET : in writeset but not modified, but one one of the children is modified or created MODIFIED_IN_WRITESET : modified and in writeset NEW_IN_WRITESET : New entity present in writeset DELETE : Deleted and in writeset

  **Example**

      let state = entity.dirtyState(); // returns the dirty state of entity
        console.log("Entity is " + state)

  Inherited from KloEntity.dirtyState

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

  Inherited from KloEntity.error

###### fetch

- fetch(): Promise\<EnvUser\>

- **Returns Promise\<EnvUser\>**

  returns its own stub data

  **Description**

  this method can be used to load all the properties of the entity object. If entity query is fired with loadAll as false, only primay key will be loaded. Other properties will be loaded onDemand. For immediate access to the other properties, use fetch on the entity object.

  **Example**

      let q=await transaction.getQueryP('d_customers')
      let entityset = await q.executeP()
      console.log(entityset[0].first_name) // undefined
      await entityset[0].fetch(); // will fetch all its data
      console.log(entityset[0].first_name) // Smith

  Inherited from KloEntity.fetch

###### fetchConfig

- fetchConfig(): Promise\<any\>

- **Returns Promise\<any\>**

  the config data of the entity

  **Description**

  this method can be used to load the config data of the entity.

  **Example**

      await entity.fetchConfig(); // returns config data of the entity

  Inherited from KloEntity.fetchConfig

###### fetchStatusConfig

- fetchStatusConfig(): Promise\<any\>

- this method can be used to load the status config data of the entity.

  **Returns Promise\<any\>**

  the status config data of the entity

  **Example**

      await entity.fetchStatusConfig(); // returns status config of the entity

  Inherited from KloEntity.fetchStatusConfig

###### fromP

- fromP(): Promise\<Object\>

- **Returns Promise\<Object\>**

  FromObject which is json representation / snapshot of old object.

  **Description**

  ‘from’ state of an entity is captured during the entity load. It returns the current loaded state of that object. FromObject will have only the properties of the current entity, that means to get the from state of a child relation entity you have to navigate till that entity object and call from. It returns FromEntity object. Transient properties, Relations and entity APIs are not accessible.

  **Example**

      console.log(entity.short_text); // "Old short text".
      entity.short_text = "New short text";
      console.log(entity.short_text); // "New short text"
      let old_data = await entity.fromP(); // returns snapshot of old object
      console.log(old_data.short_text); // "Old short text"

  Inherited from KloEntity.fromP

###### g

- g(entityProperty, type): any

- FW Internal

  **Parameters**

  | Name           | Type   | Description |
  |----------------|--------|-------------|
  | entityProperty | string | @@@         |
  | type           | String | @@@         |

  **Returns any**

  Inherited from KloEntity.g

###### generateAcsTokens

- generateAcsTokens(): Promise\<string\[\]\>

- **Returns Promise\<string\[\]\>**

  Inherited from KloEntity.generateAcsTokens

###### getAccessToken

- getAccessToken(acs_id, customData?): Promise\<string\>

- **Parameters**

  | Name       | Type   | Attributes   | Description |
  |------------|--------|--------------|-------------|
  | acs_id     | string |              | @@@         |
  | customData | any    | \<Optional\> | @@@         |

  **Returns Promise\<string\>**

  Inherited from KloEntity.getAccessToken

###### getAccessTokenIfChanged

- getAccessTokenIfChanged(): Promise\<string\[\]\>

- If access token re-calculation is needed, the updated access token list will be returned. If not, null will be returned.

  **Returns Promise\<string\[\]\>**

  Inherited from KloEntity.getAccessTokenIfChanged

###### getActualQueryPropertyName

- getActualQueryPropertyName(sQueryProperty): string

- **Parameters**

  | Name           | Type   | Description       |
  |----------------|--------|-------------------|
  | sQueryProperty | string | query property id |

  **Returns string**

  **Description**

  reutrns actual property name without attached operators

  **Example**

      let actualPropName = entity.getActualQueryPropertyName("customer_id_LIKE"); // entity -> entity from an entity set
               console.log(actualPropName); // actualPropName : "customer_id"

  Inherited from KloEntity.getActualQueryPropertyName

###### getDBselection

- getDBselection(): DbSelection

- FW Internal

  **Returns DbSelection**

  Inherited from KloEntity.getDBselection

###### getEntityInfo

- getEntityInfo(): m_entities

- **Returns m_entities**

  info entity instance (metadata) representing this entity. Info Object also follows the entity rules.

  **Description**

  This method returns the entity info of the entity object.

  **Example**

      entity.getEntityInfo(); // returns entity metadata

  Inherited from KloEntity.getEntityInfo

###### getEntityName

- getEntityName(): string

- **Returns string**

  , the string entity name as per infoObject. This name is also used by class to represent entity and in database for table name.

  **Description**

  use this method to get the entity name of the entity object.

  **Example**

      entity.getEntityName(); // returns entity name of the entity

  Inherited from KloEntity.getEntityName

###### getEntityUniqueKey

- getEntityUniqueKey(jsonData?): string

- **Parameters**

  | Name     | Type | Attributes   | Description                  |
  |----------|------|--------------|------------------------------|
  | jsonData | any  | \<Optional\> | the json data of the entity. |

  **Returns string**

  the unique key of the entity object.

  **Description**

  This method can be used to get the unique key of the entity object.

  **Example**

      entity.getEntityUniqueKey(entity._mystub._d); //jsonData is the entity data. It returns the entity unique key.
               entity.getEntityUniqueKey(); // returns the entity unique key default

  Inherited from KloEntity.getEntityUniqueKey

###### getEntityUniqueKeyFields

- getEntityUniqueKeyFields(): string\[\]

- Dummy method.

  **Returns string\[\]**

  Inherited from KloEntity.getEntityUniqueKeyFields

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

  Inherited from KloEntity.getFlavorVersionFromFv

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

  Inherited from KloEntity.getFlavorVersionFromFvid

###### getHeaders

- getHeaders(): Promise\<IMessageV4Header\>

- Retrieves the message header for the entity. If entity is not dirty it returns null.

  **Returns Promise\<IMessageV4Header\>**

  The message header object if dirty, otherwise null.

  **Example**

      const header = await entity.getHeaders();
      if (header.src_app == this.txn.$SYSTEM.flavor) {
        // Logic for messages originating from the same app
      }

  Inherited from KloEntity.getHeaders

###### getJSON

- getJSON(deep, addDeleted?, addArchieved?): Promise\<Object\>

- **Parameters**

  | Name         | Type    | Attributes   | Description                                          |
  |--------------|---------|--------------|------------------------------------------------------|
  | deep         | boolean |              | whether to include relations also in the JSON object |
  | addDeleted   | boolean | \<Optional\> | to add deleted data in JSON                          |
  | addArchieved | boolean | \<Optional\> | to add archived data in JSON                         |

  **Returns Promise\<Object\>**

  , loads all the primary relations and returns the nested json.

  **Description**

  This API returns entity data as a JSON object

  **Example**

      entity.getJSON(true, true, true); // returns JSON data of the entity

  Inherited from KloEntity.getJSON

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

  Inherited from KloEntity.getMajorVerFromFv

###### getMarkerFormat

- getMarkerFormat(): {  
      marker_color: string;  
      marker_icon: string;  
      pin: boolean;  
      pin_color: string;  
  }

- **Returns {     marker_color: string;     marker_icon: string;     pin: boolean;     pin_color: string; }**

  marker format.

  - **marker_color: string**

  - **marker_icon: string**

  - **pin: boolean**

  - **pin_color: string**

  **Description**

  this method can be overriden in the entity file to write custom logic for location APIs.

  Inherited from KloEntity.getMarkerFormat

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

  Inherited from KloEntity.getMinorFvFromFv

###### getOriginalDataP

- getOriginalDataP(): Promise\<Object\>

- **Returns Promise\<Object\>**

  Inherited from KloEntity.getOriginalDataP

###### getParentEntityP

- getParentEntityP(): Promise\<KloEntity\>

- **Returns Promise\<KloEntity\>**

  parent entity, returns null if called on root entity or if the parent could not be found. Or entityInstance.parent returns KloEntitySet containing parent entity. if using parent as relation, parent may not be there to start with it will appear only of check model update.

  **Description**

  This method can be used to get the parent entity of the current entity. If it is a root entity, it will return null. Also returns null if the parent entity could not be resolved (e.g. the entered parent key does not exist). //PR0073

  **Jeeva**

  14AUG2026 PROC-28266

  **Example**

      let order = await order_item.getParentEntityP(); // returns parent entity object of the current entity
      order?.customer_id; // Accessing the parent property (customer_id) from the parent entity (order)

  Inherited from KloEntity.getParentEntityP

###### getParentEntityUniqueKey

- getParentEntityUniqueKey(): string

- This method returns the unique key of the parent entity object.

  **Returns string**

  the key of the parent entity object.

  Inherited from KloEntity.getParentEntityUniqueKey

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

  Inherited from KloEntity.getParsedFv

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

  Inherited from KloEntity.getParsedFvid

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

  Inherited from KloEntity.getParsedVersionsFromFv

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

  Inherited from KloEntity.getPatchVerFromFv

###### getPropertyTypes

- getPropertyTypes(infoname, propertyid): Promise\<m_propertytype\>

- **Parameters**

  | Name       | Type   | Description                                                                  |
  |------------|--------|------------------------------------------------------------------------------|
  | infoname   | string | It accepts both entity and query name                                        |
  | propertyid | string | entity property id or query property id for which property type is required. |

  **Returns Promise\<m_propertytype\>**

  It returns an instance of m_propertytype which is assigned to the provided property

  **Description**

  Property type defines the type and size of data that a property can have. Multiple properties can have a single property type. This function returns the propertytype belonging to that particular entity or query property

  **Example**

      let pt = await entity.getPropertyTypes("d_customers","customer_id"); //entity -> entity from an entity set
               console.log(pt.r_domain); //this will give domain of the property, similary can use property type to get more info

  Inherited from KloEntity.getPropertyTypes

###### getPropertyTypesBatch

- getPropertyTypesBatch(infoname, propertyIds): Promise\<Map\<string, m_propertytype\>\>

- **Parameters**

  | Name        | Type       | Description                                                                     |
  |-------------|------------|---------------------------------------------------------------------------------|
  | infoname    | string     | It accepts both entity and query name                                           |
  | propertyIds | string\[\] | entity property ids or query property ids for which property types are required |

  **Returns Promise\<Map\<string, m_propertytype\>\>**

  a Map from each requested propertyid to its resolved m_propertytype (or {} if unresolved)

  **Description**

  Batch variant of getPropertyTypes for when property types are needed for many propertyids of the *same* infoname at once (e.g. every schema field of a record being validated).

  Inherited from KloEntity.getPropertyTypesBatch

###### getQuery

- getQuery(): KloQuery\<KloEntity\>

- **Returns KloQuery\<KloEntity\>**

  KloQuery instance.

  **Description**

  To get the query instance of given query name, call getQueryP method. Entity can also be used as a query without query modeling. Use entity name as Query name. Fetches data from a single or multiple entities within the same BO.

  **Example**

      let q = entity.getQuery(); // returns query instance

  Inherited from KloEntity.getQuery

###### getQueryName

- getQueryName(): string

- **Returns string**

  String representing the query name/identifier used to load this entity

  **Description**

  Gets the query name that was used to load this entity instance. This method returns the identifier of the query that fetched this entity from the database.

  **Example**

      let queryName = entity.getQueryName();
      console.log("Entity loaded using query:", queryName); // e.g., "d_order", "q_customer_lookup"

  **See**

  getEntityName to get the entity name

  Inherited from KloEntity.getQueryName

###### getRootP

- getRootP(): Promise\<KloEntity\>

- **Returns Promise\<KloEntity\>**

  , root entity, may be current object, may be parent or .... root entity represents the bo.

  **Description**

  This method returns the root entity object. Difference between root entity object and parent entity object is that, A root entity will have child entities. All child entities will have same root, where as on child entity can be a parent of other entity.

  **Example**

      let root = entity.getRootP(); // returns root entity object
      console.log(root.id) // ID001

  Inherited from KloEntity.getRootP

###### getTransaction

- getTransaction(): KloTransaction

- **Returns KloTransaction**

  KloTransaction instance associated with entity object

  **Description**

  returns the KloTransaction associated with entity object

  **See**

  - KloTransaction
  - txn for a shorthand getter for this function.

  **Example**

      let txn = ent.getTransaction();
      txn.hasDirtyObjects();

  Inherited from KloEntity.getTransaction

###### getUiPropertyType

- getUiPropertyType(infoname, propertyid): Promise\<m_propertytype\>

- **Parameters**

  | Name       | Type   | Description                                                                  |
  |------------|--------|------------------------------------------------------------------------------|
  | infoname   | string | It accepts both entity and query name                                        |
  | propertyid | string | entity property id or query property id for which property type is required. |

  **Returns Promise\<m_propertytype\>**

  It returns an instance of m_propertytype

  **Description**

  Property type defines the type and size of data that a property can have. Multiple properties can have a single property type. This function returns the propertytype belonging to that particular property Function To be used by UI or Bol Editor only

  **Example**

      let pt = await entity.getUiPropertyType("d_customers","customer_id_LIKE"); //entity -> entity from an entity set
               console.log(pt.r_domain); //this will give domain of the property, similary can use property type to get more info

  Inherited from KloEntity.getUiPropertyType

###### getUniqueEntityUniqueKey

- getUniqueEntityUniqueKey(jsonData?): string

- **Parameters**

  | Name     | Type | Attributes   | Description                  |
  |----------|------|--------------|------------------------------|
  | jsonData | any  | \<Optional\> | the json data of the entity. |

  **Returns string**

  the concatenated unique key of the entity object.

  **Description**

  This method can be used to get the concatenated unique key of the entity object.

  **Example**

      entity.getUniqueEntityUniqueKey(entity._mystub._d); //jsonData is the entity data. It returns the concatenated unique key.
               entity.getUniqueEntityUniqueKey(); // returns the concatenated entity unique key default

  Inherited from KloEntity.getUniqueEntityUniqueKey

###### getUniqueEntityUniqueKeyFields

- getUniqueEntityUniqueKeyFields(): string\[\]

- **Returns string\[\]**

  the unique properties array of the entity object.

  **Description**

  This method can be used to get the unique properties array of the entity object.

  **Example**

      entity.getUniqueEntityUniqueKeyFields(); // returns the unique properties array

  Inherited from KloEntity.getUniqueEntityUniqueKeyFields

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

  Inherited from KloEntity.info

###### loadAllIdSeries

- loadAllIdSeries(): Promise\<void\>

- **Returns Promise\<void\>**

  doesn't return anything.

  **Description**

  this method generates id series for entityproperties which has id series assigned to them. If the property is already populated, it will be ignored

  **Example**

      console.log(entity.id) // null
      await entity.loadAllIdSeries(); // loads all ID Series
      console.log(entity.id) // ID001

  Inherited from KloEntity.loadAllIdSeries

###### onAccessTokenCalculate

- onAccessTokenCalculate(tokenHandler): Promise\<void\>

- Should only gets called in the server side, Only query, calculations logics and token updation should be done in this function. Create, Update, Delete operations should not be performed in this function, cannot use, addEndpoint or sendInstantNotification.

  **Parameters**

  | Name         | Type         | Description |
  |--------------|--------------|-------------|
  | tokenHandler | TokenHandler | @@@         |

  **Returns Promise\<void\>**

  Inherited from KloEntity.onAccessTokenCalculate

###### onAfterCreate

- onAfterCreate(): Promise\<any\>

- **Returns Promise\<any\>**

  **Description**

  This method is called after the entity is created. Whenever an entity object is newly created, this method defined in that entity is called. This method can be used to write logics that are to be executed after the entity is created.

  **Example**

      public async onAfterCreate() : Promise<any> {
                   //some logic to execute after create
               }

  Inherited from KloEntity.onAfterCreate

###### onDelete

- onDelete(): Promise\<any\>

- **Returns Promise\<any\>**

  **Description This**

  method is called after the entity is deleted. Whenever an existing entity object is deleted, this method defined in that entity is called. This method can be used to write logics that are to be executed after the entity is deleted.

  **Example**

      public async onDelete() : Promise<any> {
                   //some logic to execute after delete
               }

  Inherited from KloEntity.onDelete

###### recalculateAccessTokens

- recalculateAccessTokens(): Promise\<void\>

- **Returns Promise\<void\>**

  Inherited from KloEntity.recalculateAccessTokens

###### refreshP

- refreshP(entityRefreshConfig, forceState?): Promise\<void\>

- **Parameters**

  | Name                | Type                           | Default | Description                                                                                                                                                                                                                                                                                                                     |
  |---------------------|--------------------------------|---------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  | entityRefreshConfig | boolean \| entityRefreshConfig |         | {matchcontent : {true or false, if true matches data from DB} , relationbehavior : \[{ relationstype : {"primary", "aggregate", "association"}, relationnames: "rel1,rel2,rel3/rel3_1", matchcontent : {true or false, if true matches data from DB}, rows : {true or false, if true matches data from DB for new entries} }\]} |
  | forceState          | boolean                        | false   | forceState is used with deep true, if true refreshes the relations even if no entity in the entity set is dirty. default is false                                                                                                                                                                                               |

  **Returns Promise\<void\>**

  promise. Promise does not retrun anything on resolve.

  **Description**

  deepRefresh = false : Refreshes the entity instance back to the DB state. Remove the entity from KloTransaction / writeSet. A modified entity instance dirty state is cleared. A newly created entity instance is marked deleted. A deleted entity is restored back. They also appear or disappear in the entity set where they were part of. Behaviour will be as per the network mode. deepRefresh:True : Deep refresh cascades the refresh on aggregate relation on entity set and on child entity to nth level. Deleted entity will be restored at the end of entity set.

  **Example**

      await entity.refreshP({matchcontent : true , 
                                   relationbehavior : [{
                                    relationstype : "primary",
                                    relationnames: "rel1,rel2,rel3/rel3_1",
                                    matchcontent : true,
                                    rows : true
                                  }]}, true);

  Inherited from KloEntity.refreshP

###### s

- s(entityProperty, new_value, type, resteStatus?, isPrimary?, isIDSeries?, precision?): KloEntity

- FW Internal

  **Parameters**

  | Name           | Type              | Default | Attributes   | Description |
  |----------------|-------------------|---------|--------------|-------------|
  | entityProperty | string            |         |              | @@@         |
  | new_value      | any               |         |              | @@@         |
  | type           | String            |         |              | @@@         |
  | resteStatus    | boolean           | false   |              | @@@         |
  | isPrimary      | number \| boolean | false   |              | @@@         |
  | isIDSeries     | boolean           | false   |              | @@@         |
  | precision      | number            |         | \<Optional\> | @@@         |

  **Returns KloEntity**

  Inherited from KloEntity.s

###### setLocalChange

- setLocalChange(val): void

- **Parameters**

  | Name | Type    | Description                                                                    |
  |------|---------|--------------------------------------------------------------------------------|
  | val  | boolean | If true, doesn’t create message to server. The changes will be in device only. |

  **Returns void**

  doesn't return anything

  **Description**

  On Client for OFFLINE network mode it will not inform the server about changes during save. Flag is applied only on the this instance and does not reset by itself.

  **Default**

      false

  **Example**

      entity.setLocalChange(true); // will not inform server about the changes
               entity.setLocalChange(false); // will inform server about the changes

  Inherited from KloEntity.setLocalChange

###### skipPersistance

- skipPersistance(): Promise\<void\>

- **Returns Promise\<void\>**

  doesn't return anything

  **Description**

  Call this method to skip the persistance of the entity. When committing the transaction The entity object's changes if any, will not be committed to the database.

  **Example**

      console.log(entity.description) // description
      entity.description = "New Description"
      await entity.skipPersistance(); // will skip the persistance of this entity by transaction
      await transaction.commitP();
      entity = await q.executeP()
      console.log(entity.description) // description

  Inherited from KloEntity.skipPersistance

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

  Inherited from KloEntity.throw

###### toLoadVhProp

- toLoadVhProp(prop): boolean

- **Parameters**

  | Name | Type   | Description                                                         |
  |------|--------|---------------------------------------------------------------------|
  | prop | string | The property name for which to check value help loading requirement |

  **Returns boolean**

  Boolean indicating whether VH suggestions need to be loaded

  **Description**

  Checks whether the value help (VH) property suggestions need to be loaded. This method determines if the value help cache has sufficient data or needs to fetch more suggestions. It returns true if suggestions need to be loaded, false if cache has enough data.

  **Example**

      let needsLoading = entity.toLoadVhProp("customer_id");
      if (needsLoading) {
          console.log("Loading VH suggestions for customer_id");
      }
      @private

  Inherited from KloEntity.toLoadVhProp

###### toString

- toString(): string

- **Returns string**

  , This returns a valid Stringified JSON object of an entity data, if no data then it returns "no data yet!". be careful object might not be loaded or part loaded. please ensure the pagination and selective select behavior before using it.

  **Description**

  This can be used to get the stringified JSON of the entity object, if no data present or data is null or undefined it returns "no data yet!".

  **Example**

      entity.toString(); // returns stringified form of mystub data
      Output: '{"breakdown":1,"created_by":"COMMUSER","created_on":1712043153000,"equi_desc":"Auxiliary Pump-PE-V6-41.","k_notif_id":"M100100301",}'

  Inherited from KloEntity.toString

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

  Inherited from KloEntity.trace

###### triggerAcsTokenCallBackIfRequired

- triggerAcsTokenCallBackIfRequired(): Promise\<any\>

- **Returns Promise\<any\>**

  Inherited from KloEntity.triggerAcsTokenCallBackIfRequired

###### validateP

- validateP(): Promise\<ValidationError\[\]\>

- This method is used to validate the entity object. This method will trigger the basic validation and OnValidate method.

  **Returns Promise\<ValidationError\[\]\>**

  an array of validation errors which are found in the entity object.

  **Example**

      let validationErrors = await entity.validateP(); // validates the entity object
      if(validationErrors.length)
         console.error(validationErrors);

  Inherited from KloEntity.validateP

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

  Inherited from KloEntity.warn

###### getAccessTokensForUsers

- getAccessTokensForUsers(txn, flavor, version, userAppRoleMap, accessTokenHelper): Promise\<EntityAccessTokenCallbackReturnType\>

- **Parameters**

  | Name | Type | Description |
  |---|---|---|
  | txn | KloTransaction | @@@ |
  | flavor | string | @@@ |
  | version | string | @@@ |
  | userAppRoleMap | — | @@@ |
  | accessTokenHelper | AccessTokenHelper | @@@ |

  **Returns Promise\<EntityAccessTokenCallbackReturnType\>**

  Inherited from KloEntity.getAccessTokensForUsers

###### getModularObject

- getModularObject(moduleType): KloObject

- **Parameters**

  | Name       | Type       | Description |
  |------------|------------|-------------|
  | moduleType | ModuleType | @@@         |

  **Returns KloObject**

  Inherited from KloEntity.getModularObject

### Class EnvVars

##### Constructors

###### constructor

- new EnvVars(): EnvVars

- **Returns EnvVars**

##### Properties

| Name     | Type      | Default | Description |
|----------|-----------|---------|-------------|
| \$BP     | EnvBP     |         | @@@         |
| \$GLOBAL | EnvGlobal | @@@     |             |
| \$ROLE   | EnvRole   |         | @@@         |
| \$SYSTEM | EnvSystem |         | @@@         |
| \$USER   | EnvUser   |         | @@@         |

##### Methods

###### get\$BP

- get\$BP(txn): Promise\<EnvBP\>

- **Parameters**

  | Name | Type | Description                                            |
  |------|------|--------------------------------------------------------|
  | txn  | any  | The KloTransaction instance to use for loading BP data |

  **Returns Promise\<EnvBP\>**

  Promise that resolves to the EnvBP object containing BP information

  **Description**

  Gets the Business Partner (BP) environment object for the current transaction. This method loads the BP information associated with the current user's owning BP. The BP object is cached after the first load to improve performance.

  **Example**

      let bp = await envVars.get$BP(transaction);
      console.log("BP ID:", bp.me);
      console.log("BP Type:", bp.bp_type);

  **See**

  get\$User to get user information that contains the owning BP reference

###### get\$Role

- get\$Role(txn): Promise\<EnvRole\>

- **Parameters**

  | Name | Type | Description                                              |
  |------|------|----------------------------------------------------------|
  | txn  | any  | The KloTransaction instance to use for loading role data |

  **Returns Promise\<EnvRole\>**

  Promise that resolves to the EnvRole object containing role information

  **Description**

  Gets the Role environment object for the current transaction. This method loads the role information for the current user in the current flavor/version. The role object is cached after the first load to improve performance. Note: This method only loads role information on client side.

  **Example**

      let role = await envVars.get$Role(transaction);
      console.log("Role ID:", role.role_id);
      // Access role configuration properties
      let hasPermission = role.hasAccess("order_create");

  **See**

  get\$User to get user information

###### get\$User

- get\$User(txn): Promise\<EnvUser\>

- **Parameters**

  | Name | Type | Description                                              |
  |------|------|----------------------------------------------------------|
  | txn  | any  | The KloTransaction instance to use for loading user data |

  **Returns Promise\<EnvUser\>**

  Promise that resolves to the EnvUser object containing user information

  **Description**

  Gets the User environment object for the current transaction. This method loads the user information for the currently logged-in user. The user object is cached after the first load to improve performance.

  **Example**

      let user = await envVars.get$User(transaction);
      console.log("User ID:", user.login_id);
      console.log("Owning BP:", user.owning_bp);

  **See**

  get\$BP to get the business partner information for this user

###### initEnvVarsP

- initEnvVarsP(txn, skipRole?): Promise\<EnvVars\>

- **Parameters**

  | Name     | Type           | Default | Description |
  |----------|----------------|---------|-------------|
  | txn      | KloTransaction |         | @@@         |
  | skipRole | boolean        | false   | @@@         |

  **Returns Promise\<EnvVars\>**
