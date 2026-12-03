---
sidebar_position: 19
sidebar_label: "KloQueryForRule"
title: "PROCIFY API: KloQueryForRule"
toc_max_heading_level: 3
---

# PROCIFY API: KloQueryForRule

## Classes

### Class KloQueryForRule

**Classdesc**

Base class which is extended by all the interactable objects

**Version**

6.0

**Since**

6.0

**Todo**

##### Constructors

###### constructor

- new KloQueryForRule(kloQuery): KloQueryForRule

- FW Internal

  **Parameters**

  | Name     | Type         | Description |
  |----------|--------------|-------------|
  | kloQuery | KloQueryImpl | @@@         |

  **Returns KloQueryForRule**

  Overrides KloObject.constructor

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

  Inherited from KloObject.admVersion

###### advSelect

- get advSelect(): ISelect\[\]

- **Returns ISelect\[\]**

  Array of ISelect items containing field, alias, and function properties

  **Description**

  Getter for advanced select items that include SQL functions like SUM, AVG, etc.

- set advSelect(advSelectItems): void

- **Parameters**

  | Name           | Type        | Description                                                       |
  |----------------|-------------|-------------------------------------------------------------------|
  | advSelectItems | ISelect\[\] | Array of ISelect items with field, alias, and function properties |

  **Returns void**

  **Description**

  Setter for advanced select items with SQL functions for aggregation and calculations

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

###### groupBy

- get groupBy(): string\[\]

- **Returns string\[\]**

  Array of property names that are currently set for grouping

  **Description**

  Getter for the group by clauses. Same as getGroupBy but as a property getter.

  **See**

  - getGroupBy for getting the group by clauses using a function
  - setGroupBy for setting the group by clauses

  **Example**

      let qRule: KloQueryForRule = new KloQueryForRule(queryImpl);
      qRule.groupBy = ['department', 'location'];
      let groupByClauses = qRule.groupBy; // ['department', 'location']

- set groupBy(groupByProperties): void

- **Parameters**

  | Name              | Type       | Description                                     |
  |-------------------|------------|-------------------------------------------------|
  | groupByProperties | string\[\] | Array of property names to group the results by |

  **Returns void**

  **Description**

  Setter for the group by clauses. Same as setGroupBy but as a property setter.

  **See**

  - getGroupBy for getting the group by clauses
  - setGroupBy for similar function

  **Example**

      // Group results by department and location
      queryRuleInstance.groupBy = ['department', 'location'];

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

###### skipMap

- get skipMap(): boolean

- **Returns boolean**

  the current value of skipMap property.

  **Description**

  same as getSkipMap but as a getter.

  **Example**

      qRule.setSkipMap(true);
      let skipMap = qRule.skipMap; // true

- set skipMap(skipMap): void

- **Parameters**

  | Name    | Type    | Description                                |
  |---------|---------|--------------------------------------------|
  | skipMap | boolean | whether to skip loading from cache or not. |

  **Returns void**

  **Description**

  same as setSkipMap but as a setter.

  **See**

  setSkipMap for setting the skipMap property.

  **Example**

      qRule.skipMap = true; // skip loading from cache

###### targetSource

- get targetSource(): string

- **Returns string**

- set targetSource(val): void

- **Parameters**

  | Name | Type   | Description |
  |------|--------|-------------|
  | val  | string | @@@         |

  **Returns void**

###### txn

- get txn(): KloTransaction

- **Returns KloTransaction**

  KloTransaction instance associated with query

  **Description**

  returns the KloTransaction associated with query

  **See**

  KloTransaction

  **Example**

      let txn = queryInstance.txn;
      txn.isDirty();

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

###### LoadEntityByKeyP

- LoadEntityByKeyP(key): Promise\<KloEntity\>

- LoadEntityByKeyP is used to load the complete entity object by its unique key. Similar to LoadEntityByKeyP

  **Parameters**

  | Name | Type   | Description                              |
  |------|--------|------------------------------------------|
  | key  | string | key is constructed like explained above. |

  **Returns Promise\<KloEntity\>**

  Promise resolving into Entity Object. If Entity object for given key is not found, will return null.

  **Example**

      consider an entity d_order with primary key set as order_id and plant_id.
      when you want to load an entity object with order_id as ORD001 and plant_id as PL001, the unique key is constructed as d_order@@ORD001@@PL001
      */
      let entity = await queryRuleInstance.LoadEntityByKeyP("d_order@@ORD001@@PL001");
      entity.order_id; // ORD001
      entity.plant_id; // PL001
      entity.responsible; // will return the value of responsible property of the entity.

###### applyRowWiseAuthorizationP

- applyRowWiseAuthorizationP(userIdToImpersonate?): Promise\<void\>

- Applies row wise authorization on server executed queries. Cannot be called in client side, cannot be called on non server origin queries.

  **Parameters**

  | Name                | Type   | Attributes   | Description                                                                                                          |
  |---------------------|--------|--------------|----------------------------------------------------------------------------------------------------------------------|
  | userIdToImpersonate | string | \<Optional\> | User ID whose access tokens should be used when applying row wise authorization. It only excepts a non empty string. |

  **Returns Promise\<void\>**

###### cloneclassProperties

- cloneclassProperties(): void

- FW Internal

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

###### getAdvSelect

- getAdvSelect(): ISelect\[\]

- **Returns ISelect\[\]**

  Array of ISelect items containing field, alias, and function properties

  **Description**

  Returns the current advanced select items that include SQL functions like SUM, AVG, etc.

###### getColumnFilter

- getColumnFilter(): IWhereConditions

- getColumnFilter returns the filter condition set using setColumnFilter method. Similar to getColumnFilter

  **Returns IWhereConditions**

  the filter condition set using setColumnFilter method.

  **See**

  IWhereConditions for information on the filter condition.

  **Example**

      queryRuleInstance.setColumnFilter({
              rightnode: {
                  operator: "like",
                  leftvalue: "d_order.short_text",
                  rightvalue: "%Milling machine%"
              },
              leftnode: {
                  operator: "=",
                  leftvalue: "d_order.order_id",
                  rightvalue: "ORD001"
              },
              whereoperator: WhereConnectors.OR
      });

      let filter = queryRuleInstance.getColumnFilter();
      console.log(filter);

###### getExpandAll

- getExpandAll(): string

- getExpandAll is used to get the expanding relations of the query, that is previously set using setExpandAll learn more about the expansionPath expandAll Similar to getExpandAll

  **Returns string**

  expansionPath

  **Example**

      queryRuleInstance.setExpandAll("topics");
      queryRuleInstance.setExpandAll("order_items,customer");
      queryRuleInstance.setExpandAll("order_items/item_brand,customer");
      queryRuleInstance.setExpandAll("user_grps/app_grps/apps");
      let expandAllPath = queryInstance.getExpandAll();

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

###### getGroupBy

- getGroupBy(): string\[\]

- **Returns string\[\]**

  Array of property names that are currently set for grouping

  **Description**

  Returns the current group by clauses for the query rule. Group by clauses define how the query results should be grouped together.

  **See**

  - setGroupBy for setting the group by clauses
  - groupBy for getter and setter version of this function

  **Example**

      queryRuleInstance.setGroupBy(["department", "location"]);
      let groupByClauses = queryRuleInstance.getGroupBy();
      console.log(groupByClauses); // ["department", "location"]

###### getInfoObject

- getInfoObject(): any

- **Returns any**

  the query info or entity info of the query.

  **Description**

  returns the metadata info of the query. Entity query will return entity info.

  **See**

  - m_entities for entity info structure.
  - m_queries for query info structure.

  **Example**

      let entityInfo: m_entities = queryRuleInstance.getInfoObject();
      entityInfo.entityname; // "d_order"

      let queryInfo: m_queries = queryRuleInstance.getInfoObject();
      entityInfo.entityname; // "q_get_order"

###### getIsAgg

- getIsAgg(): boolean \| "UNIQUE"

- Framework internal method.

  **Returns boolean \| "UNIQUE"**

###### getLimit

- getLimit(): number

- getLimit is used to get the limit set on the query.

  **Returns number**

  the number as set using setLimit

  **Example**

      queryRuleInstance.setLimit(10);
      let es = await queryInstance.executeP();
      let limit = queryRuleInstance.getLimit();
      es.length; // 10

###### getLoadAll

- getLoadAll(): boolean

- **Returns boolean**

  loadAll property of the query.

  **Description**

  getLoadAll method returns the current value of loadAll property. Similar to getLoadAll

  **Example**

      let loadAll = queryRuleInstance.getLoadAll();
      console.log(loadAll); // false
      queryRuleInstance.setLoadAll(true);

      loadAll = queryRuleInstance.getLoadAll();
      console.log(loadAll); // true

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

###### getNetWorkMode

- getNetWorkMode(): NetworkModes

- Similar to getNetWorkMode

  **Returns NetworkModes**

  network mode of the query.

  **Example**

      queryRuleInst.setNetWorkMode(NetworkModes.ONLINE);
      let networkMode = queryRuleInst.getNetWorkMode();
      console.log(networkMode); // prints "ONLINE"

###### getOrderBy

- getOrderBy(): IOrderBy\[\]

- **Returns IOrderBy\[\]**

  order by array of object set using setOrderBy

  **Description**

  Can be used to get the order by of the query. Similar to getOrderBy

  **Example**

      Single field sorting:
      queryRuleInstance.setOrderBy([{entityPropertyName:"d_order@sales_order_id", sort_type:QueryOrderType.ASCENDING}]);
      queryRuleInstance.setOrderBy([{entityPropertyName:"d_order@sales_order_id", sort_type:QueryOrderType.DECENDING}]);

      Multiple fields sorting:
      q.setOrderBy([
          {
              entityPropertyName:"d_order@sales_order_id",
              sort_type:QueryOrderType.DECENDING
          },
          {
              entityPropertyName:"d_order@order_date",
              sort_type:QueryOrderType.DECENDING
          }]);
      let orderbyvalues = q.getOrderBy() // [{entityPropertyName:"d_order@sales_order_id",sort_type:"DESC"},{entityPropertyName:"d_order@order_date",sort_type:"DESC"}]
      let results = await q.executeP(); // results will be sorted by sales_order_id and then by order_date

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

###### getPartialSelect

- getPartialSelect(): string\[\]

- **Returns string\[\]**

  the selective select Value as set using setPartialSelect

  **Description**

  returns the partial select set using setPartialSelect or partialSelect setter. Similar to getPartialSelect

  **Example**

      // consider a query instance of entity d_order with primary key order_id and another regular field as short_text.
      let result = await queryInstance1.executeP();
      console.log(result[0].short_text); // prints the short text

      queryRuleInstance2.setPartialSelect(["order_id"]);
      let partialSelect = queryRuleInstance2.getPartialSelect(); //["order_id"]
      result = await queryInstance2.executeP();
      console.log(result[0].short_text); // will be undefined (not loaded).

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

###### getProperty

- getProperty(fieldName): any

- **Parameters**

  | Name      | Type   | Description                                                   |
  |-----------|--------|---------------------------------------------------------------|
  | fieldName | string | The name of the property that is set to the query previously. |

  **Returns any**

  The value of the property that is present in query.

  **Description**

  getProperty returns the value that was set for a property in the query. The value of the query property defines the filter condition when querying data. The value is usually set to the query using setProperty function. In Runtime query the fieldName will be any of the entity properties. In Modeled or Native query the fieldName will be any of the query properties.

  **Example**

      queryRuleInst.setProperty("customer_id", "cust1");
      let propVal = queryRuleInst.getProperty("customer_id");
      console.log(propVal) // cust1

###### getQueryP

- getQueryP(queryid): Promise\<KloQuery\<KloEntity\>\>

- **Parameters**

  | Name    | Type   | Description                          |
  |---------|--------|--------------------------------------|
  | queryid | string | query Name or entity name as string. |

  **Returns Promise\<KloQuery\<KloEntity\>\>**

  KloQuery instance.

  **Description**

  To get the query instance of given query name, call getQueryP method. Entity can also be used as a query without query modeling. Use entity name as Query name. Fetches data from a single or multiple entities within the same BO.

  **Example**

      let q = await queryRuleInstance.getQueryP('d_no_hdr');
      let es = await q.executeP();

###### getResults

- getResults(): Promise\<any\[\]\>

- **Returns Promise\<any\[\]\>**

  raw query result as an array of JSON object representing entity objects.

  **Description**

  returns the raw query result as an array of JSON object representing entity objects. These objects are not of type KloEntity and can not be used for performing create, update or delete operations. This can be used to get the result of query in after query callbacks. Similar to getResults

  **See**

  setResults for setting the raw query result and more implementation for this method.

  **Example**

      public async afterQueryCallback(event: EventObject): Promise<void> {
          let queryInstance1 = event.getObject();
          let resultSet1 = queryInstance.getResults(); // returns array of JSON object

       let queryInstance2 = event.query1.getQueryP("another_entity");
       await queryInstance2.executeP()
          let resultSet2 = queryInstance2.getResult(); // returns array of JSON object

          // modify the resultSet
       let newResultSet = resultSet1.map((result) => {
              return Object.assign(result, resultSet2.find(obj=>obj.prop == result.prop));
          })

          queryInstance.setResults(newResultSet);
       let res = await queryInstance.getResults() // newResultResultSet
      }

###### getSharedQueryP

- getSharedQueryP(queryid): Promise\<KloQuery\<KloEntity\>\>

- **Parameters**

  | Name    | Type   | Description                           |
  |---------|--------|---------------------------------------|
  | queryid | string | : query Name or entity name as string |

  **Returns Promise\<KloQuery\<KloEntity\>\>**

  TODO: flavor name can not be taken in this function internaly it must be defaulted with current flavor.

  **Description**

  To get the query instance of given query name, call getQueryP method. Entity can also be used as a query without query modeling. Use entity name as Query name. Fetches data from a single or multiple entities within the same BO.

  **Example**

      let q = await queryRuleInstance.getSharedQueryP('env_user');
      let es = await q.executeP();

###### getSkipMap

- getSkipMap(): boolean

- **Returns boolean**

  the current value of skipMap property.

  **Description**

  return the skip value as set using setSkipMap or skipMap setter.

  **See**

  - setSkipMap for setting the skipMap property
  - skipMap for getter and setter version of this function

  **Example**

      let skipMap = qRule.getSkipMap();
      console.log(skipMap); // false

      qRule.setSkipMap(true);
      skipMap = qRule.getSkipMap();
      console.log(skipMap); // true

###### getTargetSource

- getTargetSource(): string

- **Returns string**

###### getTransaction

- getTransaction(): KloTransaction

- **Returns KloTransaction**

  KloTransaction instance associated with query

  **Description**

  returns the KloTransaction associated with query

  **See**

  - KloTransaction
  - txn for a shorthand getter for this function.

  **Example**

      let txn = queryInstance.getTransaction();
      txn.isDirty();

###### getproperyValueArray

- getproperyValueArray(): Promise\<string\[\]\>

- FW Internal

  **Returns Promise\<string\[\]\>**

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

###### isPageFault

- isPageFault(): boolean

- **Returns boolean**

  if this query is executed for loading paginated data

  **Description**

  This can be used to know if the query is executed for loading paginated data

  **Example**

      queryRuleInstance.isPageFault() // returns true or false

###### loadAllValuehelp

- loadAllValuehelp(entityPropNames, needvhproxy?, sourceRows?, isUploadRows?): Promise\<void \| Map\<string, KloValueHelp\>\>

- Given a list of entity properties, this method loads all the value help descriptions for those properties which are associated with value help. Usually, the value help description will only be loaded in the UI for the visible elements. Developers can make use of this method to load all the value help descriptions as and when required. Similar to loadAllValuehelp

  **Parameters**

  | Name            | Type       | Default | Attributes   | Description                                                                         |
  |-----------------|------------|---------|--------------|-------------------------------------------------------------------------------------|
  | entityPropNames | string\[\] |         |              | This is the name of the query property or entity property in case of runtime query. |
  | needvhproxy     | boolean    | false   |              | @@@                                                                                 |
  | sourceRows      | object\[\] |         | \<Optional\> | @@@                                                                                 |
  | isUploadRows    | boolean    | false   |              | @@@                                                                                 |

  **Returns Promise\<void \| Map\<string, KloValueHelp\>\>**

  doesn't return anything.

  **Example**

      await queryRuleInstance.loadAllValuehelp(["entityProp1","entityProp2"]);

###### setAdvSelect

- setAdvSelect(advSelectItems): KloQueryForRule

- **Parameters**

  | Name           | Type        | Description                                                       |
  |----------------|-------------|-------------------------------------------------------------------|
  | advSelectItems | ISelect\[\] | Array of ISelect items with field, alias, and function properties |

  **Returns KloQueryForRule**

  This KloQueryForRule instance for method chaining

  **Description**

  Sets advanced select items with SQL functions for aggregation and calculations

###### setColumnFilter

- setColumnFilter(WhereClauseJson, ignoreVhFilter?): void

- setColumnFilter is used to apply custom filter condition. Similar to setColumnFilter

  **Parameters**

  | Name            | Type             | Attributes   | Description                                      |
  |-----------------|------------------|--------------|--------------------------------------------------|
  | WhereClauseJson | IWhereConditions |              | the filter condition to be applied on the query. |
  | ignoreVhFilter  | boolean          | \<Optional\> | @@@                                              |

  **Returns void**

  the query result entity set.

  **Example**

      queryRuleInstance.setColumnFilter({
              rightnode: {
                  operator: "like",
                  leftvalue: "d_order.short_text",
                  rightvalue: "%Milling machine%"
              },
              leftnode: {
                  operator: "=",
                  leftvalue: "d_order.order_id",
                  rightvalue: "ORD001"
              },
              whereoperator: WhereConnectors.OR
          });

###### setExpandAll

- setExpandAll(relations): string

- setExpandAll is used to set the expanding relations of the query. learn more about expansionPath construction and usage expandAll Similar to setExpandAll

  **Parameters**

  | Name      | Type   | Description                         |
  |-----------|--------|-------------------------------------|
  | relations | string | expand all string with relation IDs |

  **Returns string**

  **Example**

      queryRuleInstance.setExpandAll("topics");
      queryRuleInstance.setExpandAll("order_items,customer");
      queryRuleInstance.setExpandAll("order_items/item_brand,customer");
      queryRuleInstance.setExpandAll("user_grps/app_grps/apps");

###### setGroupBy

- setGroupBy(groupByProperties): KloQueryForRule

- **Parameters**

  | Name              | Type       | Description                                     |
  |-------------------|------------|-------------------------------------------------|
  | groupByProperties | string\[\] | Array of property names to group the results by |

  **Returns KloQueryForRule**

  The query rule instance itself for method chaining

  **Description**

  Sets the group by clauses for the query rule. Group by clauses define how the query results should be grouped together. When group by is set, the query will aggregate results based on the specified properties.

  **See**

  - getGroupBy for getting the current group by clauses
  - groupBy for getter and setter version of this function

  **Example**

      // Group results by department and location
      queryRuleInstance.setGroupBy(["department", "location"]);

###### setIsAgg

- setIsAgg(bValue): KloQueryForRule

- Framework internal method.

  **Parameters**

  | Name   | Type                | Description |
  |--------|---------------------|-------------|
  | bValue | boolean \| "UNIQUE" | @@@         |

  **Returns KloQueryForRule**

###### setLimit

- setLimit(limitValue): KloQueryForRule

- setLimit is used to limit the maximum records to be fetched during execution. Similar to setLimit

  **Parameters**

  | Name       | Type   | Description                                                   |
  |------------|--------|---------------------------------------------------------------|
  | limitValue | number | is Maximum number of records to fetch as a part of execution. |

  **Returns KloQueryForRule**

  The Query instance itself.

  **Example**

      queryRuleInstance.setLimit(10);
      let es = await queryInstance.executeP();
      es.length; // 10

###### setLoadAll

- setLoadAll(val): KloQueryForRule

- Can be used to set the loadAll property of the query. Similar to setLoadAll

  **Parameters**

  | Name | Type    | Description                                                      |
  |------|---------|------------------------------------------------------------------|
  | val  | boolean | whether to loadAll fields at the time of query execution or not. |

  **Returns KloQueryForRule**

  The Query instance itself.

  **Example**

      let loadAll = queryRuleInstance.getLoadAll();
      console.log(loadAll); // false
      queryRuleInstance.setLoadAll(true);

      loadAll = queryRuleInstance.getLoadAll();
      console.log(loadAll); // true

###### setNetWorkMode

- setNetWorkMode(val): KloQueryForRule

- **Parameters**

  | Name | Type         | Description                    |
  |------|--------------|--------------------------------|
  | val  | NetworkModes | new network mode of the query. |

  **Returns KloQueryForRule**

  the query instance itself.

  **Description**

  setNetWorkMode is used to set the network mode of the query. Similar to setNetWorkMode

  **Example**

      queryRuleInst.setNetWorkMode(NetworkModes.ONLINE);
      let networkMode = queryRuleInst.getNetWorkMode();
      console.log(networkMode); // prints "ONLINE"

###### setOrderBy

- setOrderBy(sortOrder): KloQueryForRule

- **Parameters**

  | Name      | Type         | Description                                  |
  |-----------|--------------|----------------------------------------------|
  | sortOrder | IOrderBy\[\] | Array of IOrderBy objects, sorting sequence. |

  **Returns KloQueryForRule**

  : returns the query instance itself.

  **Description**

  Can be used to set the sorting order of the query. Similar to setOrderBy

  **Example**

      Single field sorting:
      queryInstance.setOrderBy([{entityPropertyName:"d_order@sales_order_id", sort_type:QueryOrderType.ASCENDING}]);
      queryInstance.setOrderBy([{entityPropertyName:"d_order@sales_order_id", sort_type:QueryOrderType.DECENDING}]);

      Multiple fields sorting:
      q.setOrderBy([
          {
              entityPropertyName:"d_order@sales_order_id",
              sort_type:QueryOrderType.DECENDING
          },
          {
              entityPropertyName:"d_order@order_date",
              sort_type:QueryOrderType.DECENDING
          }]);
      let orderbyvalues = q.getOrderBy() // [{entityPropertyName:"d_order@sales_order_id",sort_type:"DESC"},{entityPropertyName:"d_order@order_date",sort_type:"DESC"}]
      let results = await q.executeP(); // results will be sorted by sales_order_id and then by order_date

###### setPartialSelect

- setPartialSelect(entityPropertyNames): KloQueryForRule

- **Parameters**

  | Name                | Type       | Description                          |
  |---------------------|------------|--------------------------------------|
  | entityPropertyNames | string\[\] | array of return entity property ids. |

  **Returns KloQueryForRule**

  the query instance itself.

  **Description**

  setPartialSelect(EntityPropertyNames: Array): boolean setPartialSelect is used to set the selective select of the query. By default query execute returns all properties of return entity or all the properties provided in the query modelling. Similar to setPartialSelect

  **Example**

      // consider a query instance of entity d_order with primary key order_id and another regular field as short_text.
      let result = await queryInstance1.executeP();
      console.log(result[0].short_text); // prints the short text

      queryRuleInstance2.setPartialSelect(["order_id"]);
      let partialSelect = queryRuleInstance2.getPartialSelect(); //["order_id"]
      result = await queryInstance2.executeP();
      console.log(result[0].short_text); // will be undefined (not loaded).

###### setProperty

- setProperty(fieldName, value): void

- **Parameters**

  | Name      | Type   | Description                                                                      |
  |-----------|--------|----------------------------------------------------------------------------------|
  | fieldName | string | : is name of query property or fieldName in case of runtime query as string      |
  | value     | any    | : value to be set. ensure the right and compatible type while passing the value. |

  **Returns void**

  **Description**

  Query property defines the value of filter condition these properties are used as parameter in prepared statement. Formation of filter conditions is controlled by query modeling. While setting the property in a given query you must know the exact name of the property. Provided value must be of type as defined in query properties's property type. For date it can accept a well formatted string representing the date. It also supports relative dates. All parameters passed here are case sensitive. Note in case of modelled query, filtration with property other query properties is not supported. Example: E.g. Query which needs to fetch all the order of customer "cust1" and query takes the customer ID as input, use the setProperty. q.setProperty("customer_id", "cust1"); Or q.\[customer_id\] = "cust1";

  **Example**

      queryRuleInst.setProperty("customer_id", "cust1");
      let propVal = queryRuleInst.getProperty("customer_id");
      console.log(propVal) // cust1

###### setResults

- setResults(resultSet): any\[\]

- **Parameters**

  | Name      | Type    | Description                                                       |
  |-----------|---------|-------------------------------------------------------------------|
  | resultSet | any\[\] | JSON Array of query results, which should be returned by executeP |

  **Returns any\[\]**

  the result set itself.

  **Description**

  setResults can be used to set/override the query result in after query callback where you want to change the data before it is returned as the result of executeP. Similar to setResults

  **Example**

      public async afterQueryCallback(event: EventObject): Promise<void> {
          let queryInstance1 = event.getObject();
          let resultSet1 = queryInstance.getResults();

       let queryInstance2 = event.query1.getQueryP("another_entity");
       await queryInstance2.executeP()
          let resultSet2 = queryInstance2.getResult();

          // modify the resultSet
       let newResultSet = resultSet.map((result) => {
              return Object.assign(result, resultSet2.find(obj=>obj.prop == result.prop));
          })

          queryInstance.setResults(newResultSet);
       let res = await queryInstance.getResults() // newResultResultSet
      }

###### setSkipMap

- setSkipMap(skipMap): void

- **Parameters**

  | Name    | Type    | Description                                |
  |---------|---------|--------------------------------------------|
  | skipMap | boolean | whether to skip loading from cache or not. |

  **Returns void**

  **Description**

  setSkipMap method is used to set whether to skip loading entity data from cache or not. Usually when query is executed it will load the data from the server, and if data is already present in cache it will load from cache. This method is used to skip loading data from cache and load from server only. Use skipMap only when needed: for comparing data or checking for duplicates. It may impact performance in case of large data sets.

  **See**

  - getSkipMap for getting the current value of skipMap
  - skipMap for getter and setter version of this function

  **Example**

      // qRule is the rule callback object and does not execute the query itself.
      // executeP is called on the KloQuery returned by the transaction.
      const query = await qRule.getTransaction().getQueryP("d_order");
      query.setProperty("order_id", "ORD001");
      let result = await query.executeP();
      console.log(result[0].short_text); // cached value, when the entity is already cached.

      // In the rule callback, configure the current rule query to bypass the cache.
      qRule.setSkipMap(true);
          // The framework executes the current rule query after the callback completes.

      // To execute the query explicitly, use the KloQuery instance again:
      query.setSkipMap(true);
      result = await query.executeP();
      console.log(result[0].short_text); // latest committed value from the server.

###### setTargetSource

- setTargetSource(val): void

- **Parameters**

  | Name | Type   | Description |
  |------|--------|-------------|
  | val  | string | @@@         |

  **Returns void**

###### skipDBQueryExecution

- skipDBQueryExecution(): void

- **Returns void**

  **Description**

  Call this method to skip query from executing to database. This will skip executing the query and straight away goes for after query callbacks. Calling this method after query execution or in after query callback will not have any effect.

  **Example**

      queryRuleInstance.skipDBQueryExecution();

###### skipPersistance

- skipPersistance(): void

- **Returns void**

  **Description**

  Call this method to skip persisting changes to database. This will skip committing data change to database and straight away goes for after save callbacks. Calling this method after committing to DB or in after save callback will not have any effect.

  **Example**

      queryRuleInstance..skipPersistance();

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
