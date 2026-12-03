---
sidebar_position: 18
sidebar_label: "KloQuery"
title: "PROCIFY API: KloQuery"
toc_max_heading_level: 3
---

# PROCIFY API: KloQuery

## Classes

### Class KloQuery

**Classdesc**

Base class which is extended by all the interactable objects

**Version**

6.0

**Since**

6.0

**Todo**

**Type Parameters**

- **T extends KloEntity**

##### Constructors

###### constructor

- new KloQuery\<T\>(): KloQuery\<T\>

- **Type Parameters**

  - **T extends KloEntity**

  **Returns KloQuery\<T\>**

  Inherited from KloObject.constructor

##### Properties

| Name                        | Type       | Default                      | Description |
|-----------------------------|------------|------------------------------|-------------|
| adv_or_dyn_query_properties | @@@        | Framework internal property. |             |
| moduleNamespace             | string     | "KloObject"                  | @@@         |
| moduletype                  | ModuleType | ModuleType.BOL               | @@@         |
| EMPTY_STRING                | string     | ""                           | @@@         |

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

###### count

- get count(): number

- **Returns number**

  the count of records.

  **Description**

  count is a getter, which returns the count of qualified records. Returns the current length of entityset.

  **See**

  getCountP for getting the count of qualified records.

  **Example**

      let count = queryInstance.count;
      console.log(count); // 10

###### currentLandscape

- get currentLandscape(): string

- **Returns string**

  returns current landscape

  **Description**

  get current landscape

  **Example**

      let currentLandscape = object.currentLandscape; //object is an instance of kloObject

  Inherited from KloObject.currentLandscape

###### entityset

- get entityset(): KloEntitySet\<T\>

- **Returns KloEntitySet\<T\>**

  KloEntitySet

  **Description**

  getEntitySet returns the instance of query’s return Entity type(kloEntitySet). Query has only one instance of entity set associated with it, and it is initialized together with creation of the query of query. Until executeP is called, kloEntitySet contains zero items. Once query execution completes the same instance of the entity of entity set is populated with the result. Promise resolve of executeP will also return the same instance of KloEntitySet. Check ModelUpdate event is triggered and also entityset.fetch() is resolved on completion of execution.

  **See**

  getEntitySet

  **Example**

      let q = await transcation.getQueryP('d_no_hdr');
      await q.executeP();
      let es = q.entityset;

###### filterString

- get filterString(): string

- **Returns string**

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

      let q: KloQuery = transaction.getQueryP('d_order');
      q.groupBy = ['department', 'location'];
      let groupByClauses = q.groupBy; // ['department', 'location']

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
      queryInstance.groupBy = ['department', 'location'];
      let result = await queryInstance.executeP();

###### hasDepProps

- get hasDepProps(): boolean

- **Returns boolean**

###### isKloQuery

- get isKloQuery(): boolean

- isKloQuery is used to differentiate a kloQuery instance from other JS objects.

  **Returns boolean**

  **Example**

      let result;
      if(query.isKloQuery){
          query.setNetWorkMode("ONLINE");
          result = await query.executeP();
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

###### loadAll

- get loadAll(): boolean

- **Returns boolean**

  loadAll property of the query.

  **Description**

  same as getLoadAll but as a getter.

  **Example**

      let q = await transcation.getQueryP('d_no_hdr');
      q.loadAll = true;
      q.loadAll // true

- set loadAll(val): void

- **Parameters**

  | Name | Type    | Description                                                      |
  |------|---------|------------------------------------------------------------------|
  | val  | boolean | whether to loadAll fields at the time of query execution or not. |

  **Returns void**

  doesn't return anything as it is a setter.

  **Description**

  same as setLoadAll but as a setter.

  **Example**

      // consider a query instance of entity d_order with primary key set as order_id.
      queryInstance.loadAll = true;
      let result = await queryInstance.executeP();

      console.log(result[0].order_id); // will print the value of order_id property of the entity.
      console.log(result[0].short_text); // Since loadAll is true it will also print the value of short_text property of the entity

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

###### partialSelect

- get partialSelect(): string\[\]

- **Returns string\[\]**

  the selective select Value as set using setPartialSelect or partialSelect setter.

  **Description**

  same as getPartialSelect but as a getter.

  **See**

  - getPartialSelect for getting the current value of partialSelect using a function
  - setPartialSelect for setting the partialSelect property

  **Example**

      let q : KloQuery = transaction.getQueryP('d_no_hdr');
      q.partialSelect = ['knotif_id','notif_id'];
      let partialSelects = q.partialSelect; // ['knotif_id','notif_id']

- set partialSelect(entityPropertyNames): void

- **Parameters**

  | Name                | Type       | Description                          |
  |---------------------|------------|--------------------------------------|
  | entityPropertyNames | string\[\] | array of return entity property ids. |

  **Returns void**

  doesn't return anything as it is a setter.

  **Description**

  same as getPartialSelect but as a setter.

  **See**

  - getPartialSelect for getting the current value of partialSelect
  - setPartialSelect for similar function

  **Example**

      // consider a query instance of entity d_order with primary key order_id and another regular field as short_text.
      queryInstance.partialSelect = ['order_id'];
      result = await queryInstance.executeP();
      console.log(result[0].short_text); // will be undefined (not loaded).

###### qid

- get qid(): string

- qid is unique for each query, this value can be used to differentiate between two queries. This is rarely used.

  **Returns string**

  **Example**

      let query1 = await transaction.getQueryP("d_order");
      let query2 = await transaction.getQueryP("d_order");
      if(query1.qid === query2.qid)
              console.log("both queries are same");
      else
              console.log("both queries are different");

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

###### s_object_group

- set s_object_group(object_grp): void

- **Parameters**

  | Name       | Type   | Description                              |
  |------------|--------|------------------------------------------|
  | object_grp | string | the object group to be filtering result. |

  **Returns void**

  **Description**

  sets the object group for the query. This will be used for filtering the query results, when the query is executed. This will also be used for filtering result set of s_object_type and s_status value help. When object group is provided entries with s_object_type in all the object types of the object group will be the filter condition for the query. call with null for reseting the previous value.

  **See**

  getObjectGroup for getting the object types previously set using setObjectGroup or setObjectType.

  **Example**

      queryInstance.s_object_group = "103";
      let result = await queryInstance.executeP();

      await queryInstance.applySavedQueryValuesP({s_object_group:"103"})
      let result = await queryInstance.executeP();

###### searchParameters

- get searchParameters(): Object\[\]

- **Returns Object\[\]**

  Array.

  **Description**

  searchParameters returns the searchParameters of the Query Instance.

  **Example**

      let q = await transaction.getQueryP('d_no_hdr');
      let params = q.searchParameters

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

      // consider a query instance of entity d_order with primary key order_id and another regular field as short_text.
      let result = await queryInstance.executeP();
      console.log(result[0].short_text); // prints "short text before some else modified and committed".

      // consider someone else modified the short_text property of the same entity and committed as "short text after someone changed it".
      // now if you execute the same query again, it will load the data from cache and will not load from server.
      result = await queryInstance.executeP();
      console.log(result[0].short_text); // prints "short text before some else modified and committed".

      // now if you set skipMap to true, it will load the data from server and will not load from cache.
      queryInstance.setSkipMap(true);
      let skipmap = queryInstance.skipMap; //  returns true
      result = await queryInstance.executeP();
      console.log(result[0].short_text); // prints "short text after someone changed it".

- set skipMap(skipMap): void

- **Parameters**

  | Name    | Type    | Description                                |
  |---------|---------|--------------------------------------------|
  | skipMap | boolean | whether to skip loading from cache or not. |

  **Returns void**

  doesn't return anything as it is a setter.

  **Description**

  same as setSkipMap but as a setter.

  **See**

  setSkipMap for setting the skipMap property.

  **Example**

      queryInstance.skipMap = true; // skip loading from cache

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
      txn.hasDirtyObjects();

###### uiVar

- get uiVar(): KloQueryUIVar

- **Returns KloQueryUIVar**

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

- LoadEntityByKeyP(key, onlyCache?, forceExe?): Promise\<KloEntity\>

- LoadEntityByKeyP is used to load the complete entity object by its unique key. The unique key of the entity is constructed using the entity name and primary key set. For example: Consider an entity of name d_order and primary key set as order_id and plant_id. for a entity object with data {order_id: 1, plant_id: 2}, the unique key is constructed as d_order@@1@@2 {entity_name@@primary_field_value1@@primary_field_value2@@...} with primary keys in alphabetical order. Get unique key of the entity using KloEntity#getEntityUniqueKey(). Note: This method will check if data is in cache, if not it will fetch from server. Thus for loading a large number of entities, it is recommended to use executeP with appropriate filter.

  **Parameters**

  | Name      | Type    | Default | Attributes   | Description                                                                           |
  |-----------|---------|---------|--------------|---------------------------------------------------------------------------------------|
  | key       | string  |         |              | key is constructed like explained above.                                              |
  | onlyCache | boolean | false   |              | If onlyCache is true, it will only look for the entity in the already loaded cache.   |
  | forceExe  | boolean |         | \<Optional\> | If forceExe parameter is marked as true to skip caching and get data directly from DB |

  **Returns Promise\<KloEntity\>**

  Promise resolving into Entity Object. If Entity object for given key is not found, will return null.

  **See**

  KloEntity#getEntityUniqueKey

  **Example**

      /*
      consider an entity d_order with primary key set as order_id and plant_id.
      when you want to load an entity object with order_id as ORD001 and plant_id as PL001, the unique key is constructed as d_order@@ORD001@@PL001
      */
      let entity = await queryInstance.LoadEntityByKeyP("d_order@@ORD001@@PL001");
      entity.order_id; // ORD001
      entity.plant_id; // PL001
      entity.responsible; // will return the value of responsible property of the entity.

###### applyColumnFilterP

- applyColumnFilterP(filterJson): Promise\<KloEntitySet\<KloEntity\>\>

- applyColumnFilterP is used to apply custom filter condition. This method excepts a special structure which can be used to build the filter condition. This method will apply the filter condition on the query, executes and returns the result entity set.

  **Parameters**

  | Name       | Type             | Description                                      |
  |------------|------------------|--------------------------------------------------|
  | filterJson | IWhereConditions | the filter condition to be applied on the query. |

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  the query result entity set.

  **See**

  IWhereConditions for information on how to build the filter condition.

  **Example**

      queryInstance.applyColumnFilterP({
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

###### applyFilterFields

- applyFilterFields(propertiesArray): KloQuery\<T\>

- **Parameters**

  | Name            | Type       | Description                                           |
  |-----------------|------------|-------------------------------------------------------|
  | propertiesArray | string\[\] | list of properties to be considered for fuzzy search. |

  **Returns KloQuery\<T\>**

  the query instance.

  **Description**

  applyFilerFileds allows users to specify the list columns that should be considered while a fuzzy search / applyFilterP method is used in the query. This method expects an array of properties / column names as arguments. applyfiterP method internally considers only these properties while applying the filter. Users can also maintain the properties which are all should be considered in applyFilterP method at entity metadata. The only fields allowed for fuzzy search are of type string, text, char, and number. It doesn't support boolean, date and time fields.

  **See**

  applyFilterP for applying the filter.

  **Example**

      queryInstance.applyFilterFields(["short_text"]);
      let result = await queryInstance.applyFilterP("ORD001");
      // The above code will do a fuzzy search on short_text properties for value ORD001.

###### applyFilterP

- applyFilterP(SearchString): Promise\<KloEntitySet\<KloEntity\>\>

- **Parameters**

  | Name         | Type   | Description                    |
  |--------------|--------|--------------------------------|
  | SearchString | string | the string to be searched for. |

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  the result entity set

  **Description**

  applyFilterP can be used to apply fuzzy search for a particular string on predefined properties. The properties are provided while creating the entity metadata. Those properties can be overridden using applyFilterFields method.

  **See**

  applyFilterFields for overriding the properties to be considered for fuzzy search.

  **Example**

      queryInstance.applyFilterFields(["short_text"]);
      let result = await queryInstance.applyFilterP("ORD001");
      // The above code will do a fuzzy search on short_text properties for value ORD001.
      // result will contain data like ORD001, ORD0010, BORD001, etc.

###### applyRowWiseAuthorizationP

- applyRowWiseAuthorizationP(userIdToImpersonate?): Promise\<void\>

- Applies row wise authorization on server executed queries. Cannot be called in client side, cannot be called on non server origin queries.

  **Parameters**

  | Name                | Type   | Attributes   | Description                                                                                                          |
  |---------------------|--------|--------------|----------------------------------------------------------------------------------------------------------------------|
  | userIdToImpersonate | string | \<Optional\> | User ID whose access tokens should be used when applying row wise authorization. It only excepts a non empty string. |

  **Returns Promise\<void\>**

###### applySavedQueryValuesP

- applySavedQueryValuesP(savedQueryID): Promise\<KloQuery\<T\>\>

- **Parameters**

  | Name         | Type                    | Description                                     |
  |--------------|-------------------------|-------------------------------------------------|
  | savedQueryID | string \| SavedQueryObj | saved Query id or the saved Query object itself |

  **Returns Promise\<KloQuery\<T\>\>**

  the query instance itself

  **Description**

  This applies the parameters on this query from saved query after resetting the query. Developers should call query APIs only after calling this function because this overrides all the inputs.

  **Example**

      queryInstance.applySavedQueryValues("savedQueryId");

      queryInstance.applySavedQueryValues({
          loadAll: true,
          networkMode: NetworkModes.ONLINE
      });

###### applySortP

- applySortP(orderby): Promise\<KloEntitySet\<KloEntity\>\>

- **Parameters**

  | Name    | Type         | Description                                    |
  |---------|--------------|------------------------------------------------|
  | orderby | IOrderBy\[\] | : Array of IOrderBy objects, sorting sequence. |

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  : returns the query result entity set.

  **Description**

  applySortP is used to sort the query results. This is similar to setOrderBy but this will set the sort order, execute the query and returns the result set. Note:

  1.  When this function is called multiple sortOrders, the last sortOrders will override the previous sortOrders.
  2.  The sortOrder set using this setOrderBy api will take affect when the query is executed.
  3.  This will override the sort order set during query modeling.
  4.  In case of Native query, the sorting will be done on the provided query result.

  **See**

  - getOrderBy
  - setOrderBy
  - IOrderBy

  **Example**

      Single field sorting:
      let result = await queryInstance.applySortP([{entityPropertyName:"d_order@sales_order_id", QueryOrderType.ASCENDING}]);
      let result = await queryInstance.applySortP([{entityPropertyName:"d_order@sales_order_id", QueryOrderType.DECENDING}]);

      Multiple fields sorting:
      let result = await q.applySortP([
          {
              entityPropertyName:"d_order@sales_order_id",
              sort_type:QueryOrderType.DECENDING
          },
          {
              entityPropertyName:"d_order@order_date",
              sort_type:QueryOrderType.DECENDING
          }]);

###### applyTupleComparisionFilter

- applyTupleComparisionFilter(tupleComparisionParams): KloQuery\<T\>

- **Parameters**

  | Name                   | Type              | Description |
  |------------------------|-------------------|-------------|
  | tupleComparisionParams | ITupleComparision | @@@         |

  **Returns KloQuery\<T\>**

###### archiveLocal

- archiveLocal(): Promise\<KloEntitySet\<KloEntity\>\>

- **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  the entityset after removing the qualified records from the local store.

  **Description**

  archiveLocal method removes data which are qualified by the query from the local store on the client. No update will be done on the server.

  **See**

  deleteP for deleting the entity.

  **Example**

      let result = await queryInstance.archiveLocal();
      console.log(result); // will be the entityset after removing the qualified records from the local store.

###### attachBeforeExecute

- attachBeforeExecute(fn): void

- **Parameters**

  | Name | Type     | Description                            |
  |------|----------|----------------------------------------|
  | fn   | Function | the function to be bound to the event. |

  **Returns void**

  doesn't return anything.

  **Description**

  attachBeforeExecute will triggers the function passed as the parameter before executing the Query Instance.

  **Example**

      let q = await transaction.getQueryP('d_no_hdr');
      q.attachBeforeExecute(fn)

###### attachDataChange

- attachDataChange(fn): void

- **Parameters**

  | Name | Type     | Description                                        |
  |------|----------|----------------------------------------------------|
  | fn   | Function | the function to be bound to the data change event. |

  **Returns void**

  doesn't return anything.

  **Description**

  data change is a event which is triggered when the data of query is changed. attachDataChange is used to attach a callback function to the data change event. This will be called with parameter supplied to fireDataChange method.

  **See**

  - detachDataChange for detaching the callback function from the data change event.
  - fireDataChange for triggering the data change event.

  **Example**

      queryInstance.attachDataChange(oController.onDataChange)

###### attachErrorChange

- attachErrorChange(fn): void

- Framework internal method.

  **Parameters**

  | Name | Type     | Description |
  |------|----------|-------------|
  | fn   | Function | @@@         |

  **Returns void**

###### cloneP

- cloneP(): Promise\<KloQuery\<KloEntity\>\>

- Duplicates the query instance. This returns the new query object instance without result set. All parameters which are set to original query will remain as is in the object and can be changed before executing the clone of query. If you need multiple objects of query, call clone method multiple times. KloTransaction can not be changed. returned query belongs to the source query tree.

  **Returns Promise\<KloQuery\<KloEntity\>\>**

  Promise\<KloQuery\>

  **Example**

      let q = await transacation.getQueryP('d_no_hdr');
      q.setLoadAll(true);
      let q1 = await q.cloneP();
      q1.loadAll // true

###### closeStream

- closeStream(): Promise\<void\>

- **Returns Promise\<void\>**

  Promise that resolves when the stream is closed.

  **Description**

  closeStream releases resources associated with an active stream. Should be called when you're done retrieving chunks or want to abort streaming. The method automatically uses the active stream from the last executeStreamP() call.

  **Example**

      let stream = await query.executeStreamP(100);
      // ... process some chunks ...
      await query.closeStream();

###### detachDataChange

- detachDataChange(fn): void

- **Parameters**

  | Name | Type     | Description                                             |
  |------|----------|---------------------------------------------------------|
  | fn   | Function | the function to be detached from the data change event. |

  **Returns void**

  doesn't return anything.

  **Description**

  detachDataChange is used to detach a callback function from the data change event of the query.

  **See**

  - attachDataChange for attaching the callback function to the data change event.
  - fireDataChange for triggering the data change event.

  **Example**

      queryInstance.detachDataChange(oController.onDataChange)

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

###### executeP

- executeP(): Promise\<KloEntitySet\<KloEntity\>\>

- **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Query result set.

  **Description**

  executeP will go for execution of query to fetch the result. The Query is prepared by setting all the required properties and parameters. ExecuteP returns promise. Once execution completes, the promise is resolved with the kloEntitySet which represents an array of entities as a result. On the same Query if executeP is called more than once, re execution will happen only if forceExecute is true or query input has been changed from last execution. Earlier executions if in process are rejected with “Cancelled” error. When re execution is ignored, the old execution promise is returned. queryInstance.executeP always returns the same instance of kloEntitySet which can be directly retrieved from query.entitySet executeP only fills it with appropriate results. Network mode and KloTransaction can’t be changed in subsequent execute calls. If any property is set “null” it will get ignored at the time of query execution. Note:

  1.  If loadAll is not explicitly set to false, it will default the loadAll property to true.
  2.  For large datasets (\>10K rows), consider using executeStreamP() to prevent memory issues. executeStreamP() returns data in chunks and prevents Node.js from running out of memory.

  **See**

  executeStreamP For memory-efficient streaming execution of large datasets

  **Example**

      let q = await transaction.getQueryP('d_no_hdr');
      q.setLoadAll(true);
      let es = await q.executeP()

  **Example**

      // For large datasets, use streaming:
      let stream = await q.executeStreamP(1000); // 1000 rows per chunk
      while(!stream.isLast) {
        // Process stream (KloEntitySet with entities)
        stream = await q.getNextChunk();
      }

###### executeStreamP

- executeStreamP(rowsPerChunk?): Promise\<KloEntitySet\<KloEntity\>\>

- **Parameters**

  | Name         | Type   | Attributes   | Description                                                                  |
  |--------------|--------|--------------|------------------------------------------------------------------------------|
  | rowsPerChunk | number | \<Optional\> | Optional number of rows per chunk. If not provided, uses default chunk size. |

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Promise that resolves to the query's KloEntitySet containing current chunk with isLast and requestId properties.

  **Description**

  executeStreamP executes the query and returns a KloEntitySet with the first chunk of data. The query's entityset (accessible via query.entityset) will contain the current chunk's entities. Each call to getNextChunk() will replace the contents of query.entityset with the next chunk. The entityset contains isLast and requestId properties for streaming control.

  IDEMPOTENT: Calling executeStreamP() multiple times while a stream is active will return the same first chunk. This allows safe retries without creating duplicate streams. To reset and start a new stream, call closeStream() first.

  **Example**

      let q = await txn.getQueryP("orders");
      let stream = await q.executeStreamP(100);

      // Can access via return value OR query.entityset
      console.log(stream.length); // 100
      console.log(q.entityset.length); // 100 (same)
      console.log(stream === q.entityset); // true

      while(!stream.isLast) {
        stream = await q.getNextChunk();
        console.log(q.entityset.length); // Updated with next chunk
      }
      await q.closeStream();

###### fillSearchParameters

- fillSearchParameters(): Promise\<Object\[\]\>

- **Returns Promise\<Object\[\]\>**

  Array.

  **Description**

  fillSearchParameters will change the key values of vh to their respective description in the searchParameters of the Query Instance.

  **Example**

      let q = await transaction.getQueryP('d_no_hdr');
      let params = q.searchParameters

###### fireDataChange

- fireDataChange(): void

- **Returns void**

  doesn't return anything.

  **Description**

  data change is a event which is triggered when the data of query is changed. This can be used to triggered any methods attached to data change. This is usually used to trigger screen model refresh when query is executed or new data is created.

  **See**

  - attachDataChange for attaching the callback function from the data change event.
  - detachDataChange for removing the callback function from the data change event.

  **Example**

      queryInstance.fireDataChange(); // This will call all the callbacks registered using the attachDataChange

###### getAdvSelect

- getAdvSelect(): ISelect\[\]

- **Returns ISelect\[\]**

  Array of ISelect items containing field, alias, and function properties

  **Description**

  Returns the current advanced select items that include SQL functions like SUM, AVG, etc.

###### getColumnFilter

- getColumnFilter(): IWhereConditions

- getColumnFilter returns the filter condition set using setColumnFilter method.

  **Returns IWhereConditions**

  the filter condition set using setColumnFilter method.

  **See**

  IWhereConditions for information on the filter condition.

  **Example**

      queryInstance.setColumnFilter({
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

      let filter = queryInstance.getColumnFilter();
      console.log(filter);
      /** prints
      {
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
      }
      */

###### getCountP

- getCountP(forceExecute): Promise\<number\>

- **Parameters**

  | Name         | Type    | Description                                                                    |
  |--------------|---------|--------------------------------------------------------------------------------|
  | forceExecute | boolean | forceExecute as true will discard the earlier result and bring the new result. |

  **Returns Promise\<number\>**

  returns a promise which resolves to give count.

  **Description**

  getCountP will execute the query to fetch the count of qualified records. When you only want to get the count(number of records) from Query, you can use this api. getCountP returns promise. Once execution completes, the promise is resolved with the number which represents count as a result. Re Execution sequence is same as executeP Using count property just reflects the current length of entityset or already existing count. If a query has been executed using executeP. same result is used for getCountP. forceExecute = true will discard the earlier result and bring the new result.

  **See**

  count property for data binding. count does not triggers the evaluation just returns the stored result.

  **Example**

      let q = await transcation.getQueryP('d_no_hdr');
      let count = await q.getCountP(); // before executing the query it will be 0
      let count1 = await q.getCountP(true); // this will execute the query and get the count.

###### getEntityInfo

- getEntityInfo(): m_entities

- **Returns m_entities**

  the entity info of the query.

  **Description**

  returns the entity info of the query.

  **See**

  m_entities for entity info structure.

  **Example**

      let entityInfo = queryInstance.getEntityInfo();
      entityInfo.entityname; // "d_order"

###### getEntitySet

- getEntitySet(): KloEntitySet\<KloEntity\>

- **Returns KloEntitySet\<KloEntity\>**

  KloEntitySet

  **Description**

  getEntitySet returns the instance of query’s return Entity type(kloEntitySet). Query has only one instance of entity set associated with it, and it is initialized together with creation of the queryof query. Until executeP is called, kloEntitySet contains zero items. Once query execution completes the same instance of the entity of entity set is populated with the result. Promise resolve of executeP will also return the same instance of KloEntitySet. Check ModelUpdate event is triggered and also entityset.fetch() is resolved on completion of execution.

  **See**

  entityset

  **Example**

      let q = await transcation.getQueryP('d_no_hdr');
      await q.executeP();
      let es = q.getEntitySet();

###### getExpandAll

- getExpandAll(): string

- getExpandAll is used to get the expanding relations of the query, that is previously set using setExpandAll learn more about the expansionPath expandAll

  Note:

  1.  This will return the expansionPath as set using setExpandAll

  **Returns string**

  expansionPath

  **Example**

      queryInstance.setExpandAll("topics");
      queryInstance.setExpandAll("order_items,customer");
      queryInstance.setExpandAll("order_items/item_brand,customer");
      queryInstance.setExpandAll("user_grps/app_grps/apps");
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

  Returns the current group by clauses for the query. Group by clauses define how the query results should be grouped together.

  **See**

  - setGroupBy for setting the group by clauses
  - groupBy for getter and setter version of this function

  **Example**

      queryInstance.setGroupBy(["department", "location"]);
      let groupByClauses = queryInstance.getGroupBy();
      console.log(groupByClauses); // ["department", "location"]

###### getGroupByRaw

- getGroupByRaw(): IPriorityRawClause

- **Returns IPriorityRawClause**

###### getHavingRaw

- getHavingRaw(): IConditionalRawClause

- **Returns IConditionalRawClause**

###### getIsAgg

- getIsAgg(): boolean \| "UNIQUE"

- Framework internal method.

  **Returns boolean \| "UNIQUE"**

###### getJoinRaw

- getJoinRaw(): IRawClause

- **Returns IRawClause**

###### getLimit

- getLimit(): number

- getLimit is used to get the limit set on the query.

  **Returns number**

  the number as set using setLimit

  **See**

  setLimit

  **Default**

      0

  **Example**

      queryInstance.setLimit(10);
      let es = await queryInstance.executeP();
      es.length; // 10

      let limit = queryInstance.getLimit();
      limit; // 10

###### getLoadAll

- getLoadAll(): boolean

- **Returns boolean**

  loadAll property of the query.

  **Description**

  getLoadAll method returns the current value of loadAll property. This value can be set using setLoadAll or loadAll setter.

  **See**

  - setLoadAll to get the current value of loadAll
  - loadAll for getter and setter version of this function

  **Example**

      let loadAll = queryInstance.getLoadAll();
      console.log(loadAll); // false
      queryInstance.setLoadAll(true);

      loadAll = queryInstance.getLoadAll();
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

- Framework internal method.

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

- **Returns NetworkModes**

  the networkMode set to override the default networkMode.

  **Description**

  this method is user to get the networkMode set using setNetWorkMode

  **See**

  setNetWorkMode for setting the networkMode

  **Example**

      queryInstance.setNetWorkMode(NetworkModes.ONLINE);
      let networkMode = queryInstance.getNetWorkMode();
      console.log(networkMode); // prints "ONLINE"

###### getNextChunk

- getNextChunk(): Promise\<KloEntitySet\<KloEntity\>\>

- **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Promise that resolves to the query's KloEntitySet containing the next chunk with isLast and requestId properties.

  **Description**

  getNextChunk retrieves the next chunk of data for an active stream started by executeStreamP(). The query's entityset (accessible via query.entityset) will be cleared and populated with the next chunk. The method automatically uses the active stream from the last executeStreamP() call.

  **Example**

      let q = await txn.getQueryP("orders");
      let stream = await q.executeStreamP(100);

      let nextChunk = await q.getNextChunk();
      console.log(nextChunk[0].getEntityName()); // KloEntity methods available
      console.log(nextChunk === q.entityset); // true - same object

###### getObjectType

- getObjectType(): string \| string\[\]

- **Returns string \| string\[\]**

  object types that is set using setObjectGroup or setObjectType method. This will return undefined if no object group is set. This will affect the filter condition of query result.

  **Description**

  gets the object types set for this query using the setObjectGroup or setObjectType.

  **See**

  setObjectGroup for setting the object group for query filter.

  **Example**

      queryInstance.setObjectGroup("103");
      let obj = queryInstance.getObjectType();
      console.log(obj);// prints all the object types of object group 103 in array

###### getOrderBy

- getOrderBy(): IOrderBy\[\]

- **Returns IOrderBy\[\]**

  order by array of object set using setOrderBy

  **Description**

  getOrderBy is used to get the sorting order of the query. The sort order of the query result is dependent on the sortOrder parameter passed to the setOrderBy method.

  Note:

  1.  This method will return the sortOrder as set using setOrderBy
  2.  This method will not return the sortOrder set during query modeling.

  **Example**

      Single field sorting:
      queryInstance.setOrderBy([{entityPropertyName:"d_order@sales_order_id", QueryOrderType.ASCENDING}]);
      queryInstance.setOrderBy([{entityPropertyName:"d_order@sales_order_id", QueryOrderType.DECENDING}]);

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

###### getOrderByRaw

- getOrderByRaw(): IPriorityRawClause

- **Returns IPriorityRawClause**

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

  returns the partial select set using setPartialSelect or partialSelect setter.

  **See**

  - setPartialSelect for setting the partialSelect property
  - partialSelect for getter and setter version of this function

  **Example**

      queryInstance.setPartialSelect(["order_id"]);
      let partialSelects = queryInstance.getPartialSelect();
      console.log(partialSelects); // ["order_id"]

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

      let q : KloQuery = transaction.getQueryP("d_no_hdr");
      q.setProperty("customer_id", "cust1");
      let propVal = q.getProperty("customer_id");
      console.log(propVal) // cust1

###### getPropertyGen

- getPropertyGen(fieldName): any

- Framework internal method.

  **Parameters**

  | Name      | Type   | Description |
  |-----------|--------|-------------|
  | fieldName | string | @@@         |

  **Returns any**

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

      queryInstance.getQueryP('d_no_hdr') //can pass QueryName or EntityName;
      let es = await queryInstance.executeP();

###### getResults

- getResults(): Promise\<any\[\]\>

- **Returns Promise\<any\[\]\>**

  raw query result as an array of JSON object representing entity objects.

  **Description**

  returns the raw query result as an array of JSON object representing entity objects. These objects are not of type KloEntity and can not be used for performing create, update or delete operations. This can be used to get the result of query in after query callbacks.

  **See**

  setResults for setting the raw query result and more implementation for this method.

  **Example**

      public async afterQueryCallback(event: EventObject): Promise<void> {
          let queryInstance1 = event.getObject();
          let resultSet1 = queryInstance1.getResults();// returns array of JSON object

       let queryInstance2 = event.getObject().getQueryP("another_entity");
       await queryInstance2.executeP()
          let resultSet2 = queryInstance2.getResult();// returns array of JSON object

          // modify the resultSet
       let newResultSet = resultSet1.map((result) => {
              return Object.assign(result, resultSet2.find(obj=>obj.prop == result.prop));
          })

          queryInstance.setResults(newResultSet);
       let res = await queryInstance.getResults() // newResultResultSet
      }

###### getSelectRaw

- getSelectRaw(): IRawClause

- **Returns IRawClause**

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

      queryInstance.getSharedQueryP('env_user'); // can pass QueryName or EntityName;
      let es = await queryInstance.executeP();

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

      let skipMap = queryInstance.getSkipMap();
      console.log(skipMap); // false

      queryInstance.setSkipMap(true);
      skipMap = queryInstance.getSkipMap();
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
      txn.hasDirtyObjects();

###### getTupleComparisionFilter

- getTupleComparisionFilter(): ITupleComparision

- **Returns ITupleComparision**

###### getWhereRaw

- getWhereRaw(): IConditionalRawClause

- **Returns IConditionalRawClause**

###### getpropertyValueArray

- getpropertyValueArray(): Promise\<string\[\]\>

- Framework internal method.

  **Returns Promise\<string\[\]\>**

###### groupByP

- groupByP(properties): Promise\<KloEntity\[\]\>

- **Parameters**

  | Name       | Type       | Description                                     |
  |------------|------------|-------------------------------------------------|
  | properties | string\[\] | Grouping will happen based on these properties. |

  **Returns Promise\<KloEntity\[\]\>**

  entityset grouped based on

  **Description**

  groupByP will return a group by entityset (different than result) each row represents distinct values of given properties together. Entities in entityset are created on the fly and hold the properties specified in the parameter. It also has a relation called results pointing to the child entityset holding the filtered entity by the current row properties out of the query result.

  **Example**

      let q = await transaction.getQueryP('d_no_hdr');
      let data = q.groupByP(['loc_plant','equipment'])
       let es = await q.executeP();

###### groupByRaw

- groupByRaw(rawQuery, bindings?, priority?): void

- **Parameters**

  | Name     | Type    | Attributes   | Description |
  |----------|---------|--------------|-------------|
  | rawQuery | string  |              | @@@         |
  | bindings | any\[\] | \<Optional\> | @@@         |
  | priority | number  | \<Optional\> | @@@         |

  **Returns void**

###### havingRaw

- havingRaw(rawQuery, bindings?, connector?): void

- **Parameters**

  | Name      | Type            | Default | Attributes   | Description |
  |-----------|-----------------|---------|--------------|-------------|
  | rawQuery  | string          |         |              | @@@         |
  | bindings  | any\[\]         | \[\]    |              | @@@         |
  | connector | WhereConnectors |         | \<Optional\> | @@@         |

  **Returns void**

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

###### joinRaw

- joinRaw(rawQuery, bindings?): void

- **Parameters**

  | Name     | Type    | Attributes   | Description |
  |----------|---------|--------------|-------------|
  | rawQuery | string  |              | @@@         |
  | bindings | any\[\] | \<Optional\> | @@@         |

  **Returns void**

###### jsonToEntitySet

- jsonToEntitySet(json): KloEntity\[\]

- **Parameters**

  | Name | Type    | Description |
  |------|---------|-------------|
  | json | any\[\] | @@@         |

  **Returns KloEntity\[\]**

  Array of kloEntity

  **Description**

  Converts json array to kloEntitySet. The json must include primary keys.

  **Example**

      let res: KloEntity[] = query.jsonToEntitySet([{"pkey":"value1","key1":"value2"}, {"pkey":"value3","key1":"value4"}]);

###### loadAllValuehelp

- loadAllValuehelp(entityPropNames, needvhproxy?, sourceRows?, isUploadRows?): Promise\<void \| Map\<string, KloValueHelp\>\>

- Given a list of entity properties, this method loads all the value help descriptions for those properties which are associated with value help. Usually, the value help description will only be loaded in the UI for the visible elements. Developers can make use of this method to load all the value help descriptions as and when required.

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

      await queryInstance.loadAllValuehelp([“entityProp1”,“entityProp2”]);

###### orderByRaw

- orderByRaw(rawQuery, bindings?, priority?): void

- **Parameters**

  | Name     | Type    | Attributes   | Description |
  |----------|---------|--------------|-------------|
  | rawQuery | string  |              | @@@         |
  | bindings | any\[\] | \<Optional\> | @@@         |
  | priority | number  | \<Optional\> | @@@         |

  **Returns void**

###### refreshP

- refreshP(deepRefresh, forceState?): Promise\<KloEntitySet\<KloEntity\>\>

- **Parameters**

  | Name        | Type                           | Default | Description                                                                                                                       |
  |-------------|--------------------------------|---------|-----------------------------------------------------------------------------------------------------------------------------------|
  | deepRefresh | boolean \| entityRefreshConfig |         | boolean value for deep refresh or customized refresh for the relations.                                                           |
  | forceState  | boolean                        | false   | forceState is used with deep true, if true refreshes the relations even if no entity in the entity set is dirty. default is false |

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  the result entity set

  **Description**

  Discard all the unsaved modification including new entity and deleted entity and restores the state back as it was before the dirty state. This is equivalent to calling refresh on all the entities participating in entityset. Post discard newly created entities will vanish from entity set, deleted will reappear at the top and modified will start showing old values. The filters state (not query properties) is not considered in Refresh, all the entities, which are not visible because of filters, also get refreshed. Deleted objects will appear back on the top in entitySet again even if it is disqualified by filter. The sequence of entities in entityset may change after refresh. The Pagination state of individual entities are retained as is during refresh. If expandAll is applied on a query then all the expanded relations also get refreshed. Entity set will be matched back with DB for newly added, removed entities coming to DB via other channels, transactions like MW sync, delta sync etc. deepRefresh : boolean = false \| true Above description covers the behavior of false. Default value is false. For deepRefresh = true value. All the loaded relations ( primary, aggregated and others) are discarded except expandAll relations. With pagination disabled (loadAll = true) all the data will be reloaded for the entities of this entity set from dB. And in case of pagination data will be discarded. Behavior remains the same for offline, online and preferred online.

  **See**

  executeP for executing the query with retaining the dirty state.

  **Example**

      let result = await queryInstance.executeP();
      console.log(result[0].text); // prints "Original text"
      result[0].text = "new text";

      await queryInstance.refreshP();
      console.log(result[0].text); // prints "Original text"

###### resetParameters

- resetParameters(retainSavedQuery?): KloQuery\<T\>

- **Parameters**

  | Name             | Type    | Default | Description                                                                 |
  |------------------|---------|---------|-----------------------------------------------------------------------------|
  | retainSavedQuery | boolean | true    | this takes boolean value, in case of true, saved query values are retained. |

  **Returns KloQuery\<T\>**

  the query instance itself

  **Description**

  This resets the query parameters to default values or null. Note:

  1.  This doesn't reset the other parameters such as networkMode, skipMap, loadAll, etc. This will only reset the query parameters such as query properties.

  **Example**

      queryInstance.order_id = 'ORD05'
      let result = await queryInstance.executeP();
      result[0].order_id // will be 'ORD05'

      queryInstance.resetParameters();
      result = await queryInstance.executeP();
      result[0].order_id // will be 'ORD01' // any other instance which came first in the result.

###### selectRaw

- selectRaw(rawQuery, bindings?): void

- **Parameters**

  | Name     | Type    | Attributes   | Description |
  |----------|---------|--------------|-------------|
  | rawQuery | string  |              | @@@         |
  | bindings | any\[\] | \<Optional\> | @@@         |

  **Returns void**

###### setAdvSelect

- setAdvSelect(advSelectItems): KloQuery\<T\>

- **Parameters**

  | Name           | Type        | Description                                                       |
  |----------------|-------------|-------------------------------------------------------------------|
  | advSelectItems | ISelect\[\] | Array of ISelect items with field, alias, and function properties |

  **Returns KloQuery\<T\>**

  This KloQuery instance for method chaining

  **Description**

  Sets advanced select items with SQL functions for aggregation and calculations

###### setAsAIQuery

- setAsAIQuery(): KloQuery\<T\>

- **Returns KloQuery\<T\>**

###### setColumnFilter

- setColumnFilter(WhereClauseJson, ignoreVhFilter?): KloQuery\<T\>

- setColumnFilter is used to apply custom filter condition. This method excepts a special structure which can be used to build the filter condition. This method will set the filter condition on the query, call executeP for executing the query and getting the result entity set.

  **Parameters**

  | Name            | Type             | Attributes   | Description                                      |
  |-----------------|------------------|--------------|--------------------------------------------------|
  | WhereClauseJson | IWhereConditions |              | the filter condition to be applied on the query. |
  | ignoreVhFilter  | boolean          | \<Optional\> | @@@                                              |

  **Returns KloQuery\<T\>**

  the query result entity set.

  **See**

  IWhereConditions for information on how to build the filter condition.

  **Example**

      queryInstance.setColumnFilter({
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

- setExpandAll(expansionPath): KloQuery\<T\>

- setExpandAll is used to set the expanding relations of the query. learn more about expansionPath construction and usage expandAll

  Note:

  1.  This overrides the expansionPath set during query modeling.

  **Parameters**

  | Name          | Type   | Description                         |
  |---------------|--------|-------------------------------------|
  | expansionPath | string | expand all string with relation IDs |

  **Returns KloQuery\<T\>**

  **See**

  expandAll

  **Example**

      queryInstance.setExpandAll("topics");
      queryInstance.setExpandAll("order_items,customer");
      queryInstance.setExpandAll("order_items/item_brand,customer");
      queryInstance.setExpandAll("user_grps/app_grps/apps");

###### setGroupBy

- setGroupBy(groupByProperties): KloQuery\<T\>

- **Parameters**

  | Name              | Type       | Description                                     |
  |-------------------|------------|-------------------------------------------------|
  | groupByProperties | string\[\] | Array of property names to group the results by |

  **Returns KloQuery\<T\>**

  The query instance itself for method chaining

  **Description**

  Sets the group by clauses for the query. Group by clauses define how the query results should be grouped together. When group by is set, the query will aggregate results based on the specified properties.

  **See**

  - getGroupBy for getting the current group by clauses
  - groupBy for getter and setter version of this function

  **Example**

      // Group results by department and location
      queryInstance.setGroupBy(["department", "location"]);
      let result = await queryInstance.executeP();

###### setIsAgg

- setIsAgg(bValue): KloQuery\<T\>

- Framework internal method.

  **Parameters**

  | Name   | Type                | Description |
  |--------|---------------------|-------------|
  | bValue | boolean \| "UNIQUE" | @@@         |

  **Returns KloQuery\<T\>**

###### setLimit

- setLimit(limitValue): KloQuery\<T\>

- setLimit is used to limit the maximum records to be fetched during execution. if Limit is set \#length will return the number of entity loaded.

  Note:

  1.  calling this only sets the limit. To execute the query, call executeP

  **Parameters**

  | Name       | Type   | Description                                                   |
  |------------|--------|---------------------------------------------------------------|
  | limitValue | number | is Maximum number of records to fetch as a part of execution. |

  **Returns KloQuery\<T\>**

  The Query instance itself.

  **See**

  getLimit

  **Example**

      queryInstance.setLimit(10);
      let es = await queryInstance.executeP();
      es.length; // 10

      let es = await queryInstance.setLimit(12).executeP();
      es.length; // 12

###### setLoadAll

- setLoadAll(bValue): KloQuery\<T\>

- setLoadAll method takes a boolean value of true or false. When set to true, it will load all the fields / properties for each records from the server. When set to false, it will load only the primary fields / properties of each record and others will be loaded onDemand. Note: Setting loadAll false doesn't mean number of entities loaded will be less. It will load all the entities for the given condition, but with only primary fields / properties will be loaded. loadAll only sets the query condition, to take effect executeP must be called.

  **Parameters**

  | Name   | Type    | Description                                                      |
  |--------|---------|------------------------------------------------------------------|
  | bValue | boolean | whether to loadAll fields at the time of query execution or not. |

  **Returns KloQuery\<T\>**

  The Query instance itself.

  **See**

  - getLoadAll to get the current value of loadAll
  - loadAll for getter and setter version of this function
  - setLimit for loading only limited number of records

  **Example**

      // consider a query instance of entity d_order with primary key set as order_id.
      queryInstance.setLoadAll(false);
      let result = await queryInstance.executeP();

      console.log(result[0].order_id); // will print the value of order_id property of the entity.
      console.log(result[0].short_text); // Since it is not a primary key property, it will print undefined and trigger loading the whole entity

      // wait for the entity to load
      sleep(1000); // just an abstract function to wait for 1 second

      console.log(result[0].short_text); // will print the actual value of short_text property of the entity.

###### setNetWorkMode

- setNetWorkMode(val): KloQuery\<T\>

- Application code can set the network mode explicitly to override the network mode for query instance at runtime using setNetWorkMode. It is required in exceptional situations only. Best practice is to define it by query/entity model. Network mode is determined in the following precedence order. setNetworkMode method(highest) Network mode in query definition (if specified) network mode in entity definition (if specified) Network mode in flavor (Mandatory field) (lowest) Network mode defines the process flow for query. Same query can be called ONLINE as well as OFFLINE.

  ONLINE - when in client query will be executed to server, and data will be pulled from server. Doesn't make any difference in server. OFFLINE - when in client query will be executed to local db, and data will be pulled from local db. Doesn't make any difference in server. SAP_ONLINE - data will be pulled from SAP server irrespective of the caller environment. SAP_PREFERRED_ONLINE - data will be pulled from local db incase of client and changes will be persisted in SAP server. This network mode is not supported in server. ODATA - data will be pulled from ODATA server irrespective of the caller environment.

  **Parameters**

  | Name | Type         | Description                                      |
  |------|--------------|--------------------------------------------------|
  | val  | NetworkModes | networkMode to override the current networkMode. |

  **Returns KloQuery\<T\>**

  the query instance itself

  **Example**

      queryInstance.setNetWorkMode(NetworkModes.ONLINE);
      let result = await queryInstance.executeP();
      result // will be fetched from server

###### setObjectGroup

- setObjectGroup(object_grp?): KloQuery\<T\>

- **Parameters**

  | Name       | Type   | Attributes   | Description                              |
  |------------|--------|--------------|------------------------------------------|
  | object_grp | string | \<Optional\> | the object group to be filtering result. |

  **Returns KloQuery\<T\>**

  the query instance itself for chained function calling.

  **Description**

  sets the object group for the query. This will be used for filtering the query results, when the query is executed. This will also be used for filtering result set of s_object_type and s_status value help. When object group is provided entries with s_object_type in all the object types of the object group will be the filter condition for the query. call with null for reseting the previous value.

  **See**

  getObjectGroup for getting the object types previously set using setObjectGroup or setObjectType.

  **Example**

      queryInstance.setObjectGroup("103");
      let result = await queryInstance.executeP();

      // Since setObjectGroup returns the query instance itself. we can call executeP link this too.
      let result = await queryInstance.setObjectGroup("103").executeP();

###### setObjectType

- setObjectType(objectType): KloQuery\<T\>

- **Parameters**

  | Name       | Type                 | Description                                                  |
  |------------|----------------------|--------------------------------------------------------------|
  | objectType | string \| string\[\] | object type or list of object types to be set for the query. |

  **Returns KloQuery\<T\>**

  the query instance itself.

  **Description**

  sets the object type filter for the query instance. Object type or list of object types can be provided. The query result will be filtered based on the provided object type(s).

  **See**

  setObjectGroup for setting the object group for query filter.

  **Example**

      queryInstance.setObjectType("M01");
      let objectType = queryInstance.getObjectType();
      console.log(objectType);// prints "M01"

      let es = await queryInstance.executeP();
      es.map(a=>a.s_object_type); // prints "M01" for all the records.

###### setOrderBy

- setOrderBy(sortOrder): KloQuery\<T\>

- **Parameters**

  | Name      | Type         | Description                                  |
  |-----------|--------------|----------------------------------------------|
  | sortOrder | IOrderBy\[\] | Array of IOrderBy objects, sorting sequence. |

  **Returns KloQuery\<T\>**

  returns the query instance itself.

  **Description**

  setOrderBy is used to set the sorting order of the query. The sort order of the query result is dependent on the sortOrder parameter passed to the stOrderBy method. The sortOrder parameter is an array of objects of type IOrderBy. The IOrderBy interface has two properties, entityPropertyName and sort_type. The entityPropertyName is the fully qualified entity property name. i.e. entityname + “@” + entitypropertyname. The sort_type is the sorting order. The sorting order can be either QueryOrderType i.e ASC or DESC (Default is ASC). The sorting sequence will be based on the order of the sortOrder array. The first element of the sortOrder array will be the first sorting criteria and so on.

  Note:

  1.  When this function is called multiple sortOrders, the last sortOrders will override the previous sortOrders.
  2.  The sortOrder set using this setOrderBy api will take affect when the query is executed.
  3.  This will override the sort order set during query modeling.
  4.  In case of Native query, the sorting will be done on the provided query result.

  **See**

  - getOrderBy
  - applySortP
  - IOrderBy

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
      let results = await q.executeP(); // results will be sorted by sales_order_id and then by order_date

###### setPartialSelect

- setPartialSelect(entityPropertyNames): KloQuery\<T\>

- **Parameters**

  | Name                | Type       | Description                          |
  |---------------------|------------|--------------------------------------|
  | entityPropertyNames | string\[\] | array of return entity property ids. |

  **Returns KloQuery\<T\>**

  the query instance itself.

  **Description**

  setPartialSelect(EntityPropertyNames: Array): boolean setPartialSelect is used to set the selective select of the query. By default query execute returns all properties of return entity or all the properties provided in the query modelling. To override the default behavior or properties set during the query modelling, setPartialSelect method can be use. This accepts only the properties of the return entity. when properties that are not loaded by partial select are accessed, it will trigger the loading of the complete entity from the server. Note: This can be used to effectively load only the data that is accessed, but, if any data which is not loaded by partial select is accessed, it will trigger the loading of the complete entity from the server. This will result in performance issues.

  **See**

  - partialSelect for getter and setter version of this function
  - getPartialSelect for getting the current value of partialSelect

  **Example**

      // consider a query instance of entity d_order with primary key order_id and another regular field as short_text.
      queryInstance.setPartialSelect(["order_id"]);
      result = await queryInstance.executeP();
      console.log(result[0].short_text); // will be undefined (not loaded).

###### setPinMapping

- setPinMapping(mapping, pinInfo, skipPins): void

- **Parameters**

  | Name     | Type            | Description |
  |----------|-----------------|-------------|
  | mapping  | IpinMapping\[\] | @@@         |
  | pinInfo  | IpinInfo\[\]    | @@@         |
  | skipPins | boolean         | @@@         |

  **Returns void**

###### setProperty

- setProperty(fieldName, value): KloQuery\<T\>

- **Parameters**

  | Name      | Type   | Description                                                                      |
  |-----------|--------|----------------------------------------------------------------------------------|
  | fieldName | string | : is name of query property or fieldName in case of runtime query as string      |
  | value     | any    | : value to be set. ensure the right and compatible type while passing the value. |

  **Returns KloQuery\<T\>**

  **Description**

  Query property defines the value of filter condition these properties are used as parameter in prepared statement. Formation of filter conditions is controlled by query modeling. While setting the property in a given query you must know the exact name of the property. Provided value must be of type as defined in query properties's property type. For date it can accept a well formatted string representing the date. It also supports relative dates. All parameters passed here are case sensitive. Note in case of modelled query, filtration with property other query properties is not supported. Example: E.g. Query which needs to fetch all the order of customer "cust1" and query takes the customer ID as input, use the setProperty. q.setProperty(‘customer_id’, "cust1"); Or q.\[customer_id\] = "cust1";

  **Example**

      let q : KloQuery = transaction.getQueryP("d_no_hdr");
      q.setProperty("customer_id", "cust1");
      let propVal = q.getProperty("customer_id");
      console.log(propVal) // cust1

###### setPropertyGen

- setPropertyGen(fieldName, value): void

- Framework internal method.

  **Parameters**

  | Name      | Type   | Description |
  |-----------|--------|-------------|
  | fieldName | string | @@@         |
  | value     | any    | @@@         |

  **Returns void**

###### setResults

- setResults(resultSet): any\[\]

- **Parameters**

  | Name      | Type    | Description                                                       |
  |-----------|---------|-------------------------------------------------------------------|
  | resultSet | any\[\] | JSON Array of query results, which should be returned by executeP |

  **Returns any\[\]**

  the Array of JSON objects.

  **Description**

  setResults can be used to set/override the query result in after query callback where you want to change the data before it is returned as the result of executeP. setResults expects JSON array unlike KloEntitySet. The JSON array should have properties same as of the query return entity. Usually setResults is used as a convenient method of modifying the result of query which is used to display in the UI by reducing manual complex bindings. setResults can be used to combine data from two different entities and return the result as a single transient entity's query result. The 'setResults' method is designed to accept raw data only. Before passing resultSet to this function, if you are working with a query, make sure to use 'getResults()' after executing to get raw result set, and if you are working with entity object(s), use 'getJSON()', in order to convert it into raw format.

  Note: This method is completely for the purpose of modifying the result of query. This API does not change and persisting data. This method is only useful before the queryInstance returns the result. Once the result is returned, this method will not have any effect on the returned result.

  Do not use for:

  1.  transferring random data from server to client or vice versa. Instead use App Services.
  2.  filtering or sorting the results of query. Processing large data may slow down UI or will cause memory issues in server. Instead use query method.
  3.  performing Create, Update or Delete operations on the result of query. Instead use KloEntitySet or KloTransaction methods.

  **See**

  - getResults
  - executeP

  **Example**

      public async afterQueryCallback(event: EventObject): Promise<void> {
          let queryInstance1 = event.getObject();
          let resultSet1 = queryInstance1.getResults(); // returns Array of JSON object.

       let queryInstance2 = event.getObject().getQueryP("another_entity");
       await queryInstance2.executeP()
          let resultSet2 = queryInstance2.getResult(); // returns Array of JSON object.

          // modify the resultSet
       let newResultSet = resultSet1.map((result) => {
              return Object.assign(result, resultSet2.find(obj=>obj.prop == result.prop));
          })

          queryInstance.setResults(newResultSet);
      }

###### setSkipMap

- setSkipMap(skipMap): KloQuery\<T\>

- **Parameters**

  | Name    | Type    | Description                                |
  |---------|---------|--------------------------------------------|
  | skipMap | boolean | whether to skip loading from cache or not. |

  **Returns KloQuery\<T\>**

  the Query instance itself.

  **Description**

  setSkipMap method is used to set whether to skip loading entity data from cache or not. Usually when query is executed it will load the data from the server, and if data is already present in cache it will load from cache. This method is used to skip loading data from cache and load from server only. Setting this property will only change the query condition, to take get result executeP must be called.

  **See**

  - getSkipMap for getting the current value of skipMap
  - skipMap for getter and setter version of this function
  - refreshP for pulling the fresh data from the server and updating the cache.

  **Example**

      // consider a query instance of entity d_order with primary key order_id and another regular field as short_text.
      let result = await queryInstance.executeP();
      console.log(result[0].short_text); // prints "short text before some else modified and committed".

      // consider someone else modified the short_text property of the same entity and committed as "short text after someone changed it".
      // now if you execute the same query again, it will load the data from cache and will not load from server.
      result = await queryInstance.executeP();
      console.log(result[0].short_text); // prints "short text before some else modified and committed".

      // now if you set skipMap to true, it will load the data from server and will not load from cache.
      queryInstance.setSkipMap(true);
      result = await queryInstance.executeP();
      console.log(result[0].short_text); // prints "short text after someone changed it".

      > **Note:**
      When skipMap is true the query reads directly from the database and ignores uncommitted write-set changes.
      Use it to get the latest committed data from the DB; results may differ from cached or uncommitted values.
      Use skipMap only when needed: for comparing data or checking for duplicates.
      It may impact performance in case of large data sets.

###### setTargetSource

- setTargetSource(val): void

- **Parameters**

  | Name | Type   | Description |
  |------|--------|-------------|
  | val  | string | @@@         |

  **Returns void**

###### subscribeToIncomingData

- subscribeToIncomingData(Query): void

- subscribeToIncomingData is used to subscribe to the incoming data of the query. When data is synced to the device, this will be triggered with the data.

  **Parameters**

  | Name  | Type                                  | Description                                                       |
  |-------|---------------------------------------|-------------------------------------------------------------------|
  | Query | KloQuery\<KloEntity\> \| KloQueryImpl | Query instance which needs to be subscribed to the incoming data. |

  **Returns void**

  doesn't return anything.

  **Example**

      let q1 = await transaction.getQueryP('d_no_hdr');
      q1.subscribeToIncomingData();

###### syncData

- syncData(entity, expandAll?): Promise\<void\>

- Using sync data API, the developers can sync any entity data from server to device. This API syncs the supplied entity and relations data if expandall is provided to the device

  **Parameters**

  | Name      | Type      | Attributes   | Description                             |
  |-----------|-----------|--------------|-----------------------------------------|
  | entity    | KloEntity |              | kloEnity Object to be synced            |
  | expandAll | string    | \<Optional\> | relations names that need to be loaded. |

  **Returns Promise\<void\>**

  void

  **See**

  refreshP for refreshing the complete query data.

  **Example**

      QueryInst.syncData(oEntity,”items”);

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

###### unSubscribeToIncomingData

- unSubscribeToIncomingData(Query): void

- unSubscribeToIncomingData is used to unsubscribe to the incoming data of the query. When data is synced to the device, this will be triggered with the data.

  **Parameters**

  | Name  | Type                                  | Description                                                       |
  |-------|---------------------------------------|-------------------------------------------------------------------|
  | Query | KloQuery\<KloEntity\> \| KloQueryImpl | Query instance which needs to be subscribed to the incoming data. |

  **Returns void**

  doesn't return anything.

  **Example**

      let q1 = await transaction.getQueryP('d_no_hdr');
      q1.unSubscribeToIncomingData();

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

###### whereRaw

- whereRaw(rawQuery, bindings?, connector?): void

- **Parameters**

  | Name      | Type            | Default | Attributes   | Description |
  |-----------|-----------------|---------|--------------|-------------|
  | rawQuery  | string          |         |              | @@@         |
  | bindings  | any\[\]         | \[\]    |              | @@@         |
  | connector | WhereConnectors |         | \<Optional\> | @@@         |

  **Returns void**

###### getModularObject

- getModularObject(moduleType): KloObject

- **Parameters**

  | Name       | Type       | Description |
  |------------|------------|-------------|
  | moduleType | ModuleType | @@@         |

  **Returns KloObject**

  Inherited from KloObject.getModularObject
