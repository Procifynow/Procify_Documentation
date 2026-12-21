---
sidebar_position: 15
sidebar_label: "KloEntitySet"
title: "PROCIFY API: KloEntitySet"
toc_max_heading_level: 3
---

# PROCIFY API: KloEntitySet

## Classes

### Class KloEntitySet

**Type Parameters**

- **T extends KloEntity**

##### Constructors

###### constructor

- new KloEntitySet\<T\>(QueryInstance): KloEntitySet\<T\>

- FW Internal

  **Type Parameters**

  - **T extends KloEntity**

  **Parameters**

  | Name          | Type         | Description |
  |---------------|--------------|-------------|
  | QueryInstance | KloQueryImpl | @@@         |

  **Returns KloEntitySet\<T\>**

  Overrides Array\<T\>.constructor

##### Properties

| Name            | Type             | Attributes   | Description                                                                                                   |
|-----------------|------------------|--------------|---------------------------------------------------------------------------------------------------------------|
| \[unscopables\] | @@@              |              | Is an object whose properties have the value 'true' when they will be absent when used in a 'with' statement. |
| isLast          | boolean          | \<Optional\> | @@@                                                                                                           |
| length          | number           |              | Gets or sets the length of the array. This is a number one higher than the highest index in the array.        |
| q               | KloQueryImpl     |              | @@@                                                                                                           |
| requestId       | string           | \<Optional\> | @@@                                                                                                           |
| \[species\]     | ArrayConstructor |              | @@@                                                                                                           |

##### Accessors

###### isDirty

- get isDirty(): boolean

- **Returns boolean**

  true if dirty else false.

  **Description**

  Can be used to check if the entity set is dirty or not. The entity set would be dirty if any of the entity in the set is dirty.

  **Example**

      let isDirty = entityset.isDirty;
      if(isDirty)
           console.log("Entity is in Dirty State")

###### isEntitySet

- get isEntitySet(): boolean

- **Returns boolean**

  true

  **Description**

  This getter can be used to check whether the object is an entitySet or not.

  **Example**

      if(entityset.isEntitySet) // Checking if the object is entity set
      await entityset.newEntityP(0, {key: “value“}) // If entity set, calling entiyset API.

###### txn

- get txn(): KloTransaction

- **Returns KloTransaction**

  KloTransaction instance associated with entity set

  **Description**

  returns the KloTransaction associated with entity set

  **See**

  KloTransaction

  **Example**

      let txn = entitySet.txn;
      txn.isDirty();

##### Methods

###### \[iterator\]

- \[iterator\](): IterableIterator\<T\>

- Iterator

  **Returns IterableIterator\<T\>**

  Inherited from Array.\[iterator\]

###### addToMap

- addToMap(keys, map?, separator?, replaceOriginal?): {}

- **Parameters**

  | Name            | Type       | Default | Description                                                                                                         |
  |-----------------|------------|---------|---------------------------------------------------------------------------------------------------------------------|
  | keys            | string\[\] |         | names of the entity properties to construct the property name. values of these property is used for making the key. |
  | map             | {}         | {}      | object in which properties need to be added if not provided it will create an empty object.                         |
  | separator       | string     | ""      | in case of multiple keys if any separator required in the keys.                                                     |
  | replaceOriginal | boolean    | false   | if key already present in object then replace the content or keep original.                                         |

  **Returns {}**

  returns the object which was provided other wise new one.

  **Description**

  construct the map(object with property). each item in entity set becomes property. and item becomes content.

  **Example**

      let map = entityset.addToMap(["id", "desc"], {}, "@@", false);
      console.log(map) // {M10203011@@Testgv: t, M100100301@@test123456: t, M10051817@@DSDSDHello: t, M10051814@@JJJHello: t, M10051811@@banana: t, …}

###### applyFilterFields

- applyFilterFields(propertiesArray): Promise\<KloEntitySet\<T\>\>

- **Parameters**

  | Name            | Type       | Description                                           |
  |-----------------|------------|-------------------------------------------------------|
  | propertiesArray | string\[\] | list of properties to be considered for fuzzy search. |

  **Returns Promise\<KloEntitySet\<T\>\>**

  the query instance.

  **Description**

  applyFilerFileds allows users to specify the list columns that should be considered while a fuzzy search. This method is similar to KloQuery#applyFilterFields but it is applicable on the entity set.

  **See**

  applyFilterP for applying the filter.

  **Example**

      let filteredES = await entityset.applyFilterFields(["order_id"]);
      let result = await entityset.applyFilterP("ORD001");
      // The above code will do a fuzzy search on order_id property for value ORD001.

###### applyFilterP

- applyFilterP(SearchString): Promise\<KloEntitySet\<KloEntity\>\>

- **Parameters**

  | Name         | Type   | Description                                |
  |--------------|--------|--------------------------------------------|
  | SearchString | string | the string to be applied for fuzzy search. |

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  the query result entity set

  **Description**

  this method can be used to filter the fuzzy fields with the search string. Similar to KloQuery#applyFilterP but it is applicable on the entity set.

  **Example**

      let filteredES = await entityset.applyFilterFields(["order_id"]);
      let result = await entityset.applyFilterP("ORD001");
      // The above code will do a fuzzy search on short_text properties for value ORD001.
      // result will contain data like ORD001, ORD0010, BORD001, etc.

###### applySortP

- applySortP(orderby): Promise\<KloEntitySet\<KloEntity\>\>

- **Parameters**

  | Name    | Type         | Description                                       |
  |---------|--------------|---------------------------------------------------|
  | orderby | IOrderBy\[\] | : Array of IOrderBy objects, sorting sequence. \* |

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  : returns the query result entity set. \*

  **Description**

  applySortP is used to sort the query results.

  - This method is similar to KloQuery#applySortP but it is applicable on the entity set.
  - 

  **Example**

      console.log(entityset[0].price) // 500
         *          let sortedES = await entityset.applySortP([{entityPropertyName: "prop1",sort_type: QueryOrderType.ASCENDING}]);
                    console.log(entityset[0].price) // 100 (logs changed value after sorting)
                    let sortedES = await entityset.applySortP([{entityPropertyName: "prop1",sort_type: QueryOrderType.DECENDING}]);
                    console.log(entityset[0].price) // 800 (logs changed value after sorting)

###### at

- at(index): T

- Takes an integer value and returns the item at that index, allowing for positive and negative integers. Negative integers count back from the last item in the array.

  **Parameters**

  | Name  | Type   | Description |
  |-------|--------|-------------|
  | index | number | @@@         |

  **Returns T**

  Inherited from Array.at

###### clone

- clone(): KloEntitySet\<T\>

- FW Internal

  **Returns KloEntitySet\<T\>**

###### concat

- concat(...items): T\[\]

- **Parameters**

  | Name  | Type                 | Description                                                    |
  |-------|----------------------|----------------------------------------------------------------|
  | items | ConcatArray\<T\>\[\] | Additional arrays and/or items to add to the end of the array. |

  **Returns T\[\]**

  **Description**

  Combines two or more arrays. This method returns a new array without modifying any existing arrays.

  **Example**

      let concatinatedData = entityset.concat(someOtherEntitySet);

  Overrides Array.concat

- concat(...items): T\[\]

- **Parameters**

  | Name  | Type                        | Description |
  |-------|-----------------------------|-------------|
  | items | (T \| ConcatArray\<T\>)\[\] | @@@         |

  **Returns T\[\]**

  Overrides Array.concat

###### copyWithin

- copyWithin(target, start, end?): KloEntitySet\<T\>

- Returns the this object after copying a section of the array identified by start and end to the same array starting at position target

  **Parameters**

  | Name   | Type   | Attributes   | Description                                                                                           |
  |--------|--------|--------------|-------------------------------------------------------------------------------------------------------|
  | target | number |              | If target is negative, it is treated as length+target where length is the length of the array.        |
  | start  | number |              | If start is negative, it is treated as length+start. If end is negative, it is treated as length+end. |
  | end    | number | \<Optional\> | If not specified, length of the this object is used as its default value.                             |

  **Returns KloEntitySet\<T\>**

  Inherited from Array.copyWithin

###### entries

- entries(): IterableIterator\<\[: number, : T\]\>

- Returns an iterable of key, value pairs for every entry in the array

  **Returns IterableIterator\<\[: number, : T\]\>**

  Inherited from Array.entries

###### every

- every\<S\>(predicate, thisArg?): this is S\[\]

- Determines whether all the members of an array satisfy the specified test.

  **Type Parameters**

  - **S extends KloEntity**

  **Parameters**

  | Name      | Type                                   | Attributes   | Description                                                                                                                                                                                                                                  |
  |-----------|----------------------------------------|--------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  | predicate | ((value, index, array) =\> value is S) |              | A function that accepts up to three arguments. The every method calls the predicate function for each element in the array until the predicate returns a value which is coercible to the Boolean value false, or until the end of the array. |
  | thisArg   | any                                    | \<Optional\> | An object to which the this keyword can refer in the predicate function. If thisArg is omitted, undefined is used as the this value.                                                                                                         |

  **Returns this is S\[\]**

  Inherited from Array.every

- every(predicate, thisArg?): boolean

- Determines whether all the members of an array satisfy the specified test.

  **Parameters**

  | Name      | Type                                | Attributes   | Description                                                                                                                                                                                                                                  |
  |-----------|-------------------------------------|--------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  | predicate | ((value, index, array) =\> unknown) |              | A function that accepts up to three arguments. The every method calls the predicate function for each element in the array until the predicate returns a value which is coercible to the Boolean value false, or until the end of the array. |
  | thisArg   | any                                 | \<Optional\> | An object to which the this keyword can refer in the predicate function. If thisArg is omitted, undefined is used as the this value.                                                                                                         |

  **Returns boolean**

  Inherited from Array.every

###### fetch

- fetch(): Promise\<KloEntitySet\<T\>\>

- **Returns Promise\<KloEntitySet\<T\>\>**

  Promise that resolves to the fully loaded entity set instance

  **Description**

  Waits for the entity set data to be completely loaded from the database. When relation data is accessed, the entity set instance is returned immediately and data is loaded asynchronously. Use this method to wait until the loading process is complete before proceeding.

  **Example**

      let relationEntities = entity.order_items; // Gets entity set immediately
      let loadedEntitySet = await relationEntities.fetch(); // Waits for data to load
      console.log("Loaded items count:", loadedEntitySet.length);

      // Using with forEach
      let items = await entity.order_items.fetch();
      items.forEach(item => console.log("Item:", item.item_name));

###### fill

- fill(value, start?, end?): KloEntitySet\<T\>

- Changes all array elements from `start` to `end` index to a static `value` and returns the modified array

  **Parameters**

  | Name  | Type   | Attributes   | Description                                                                                                                       |
  |-------|--------|--------------|-----------------------------------------------------------------------------------------------------------------------------------|
  | value | T      |              | value to fill array section with                                                                                                  |
  | start | number | \<Optional\> | index to start filling the array at. If start is negative, it is treated as length+start where length is the length of the array. |
  | end   | number | \<Optional\> | index to stop filling the array at. If end is negative, it is treated as length+end.                                              |

  **Returns KloEntitySet\<T\>**

  Inherited from Array.fill

###### filter

- filter\<S\>(predicate, thisArg?): S\[\]

- Returns the elements of an array that meet the condition specified in a callback function.

  **Type Parameters**

  - **S extends KloEntity**

  **Parameters**

  | Name      | Type                                   | Attributes   | Description                                                                                                                           |
  |-----------|----------------------------------------|--------------|---------------------------------------------------------------------------------------------------------------------------------------|
  | predicate | ((value, index, array) =\> value is S) |              | A function that accepts up to three arguments. The filter method calls the predicate function one time for each element in the array. |
  | thisArg   | any                                    | \<Optional\> | An object to which the this keyword can refer in the predicate function. If thisArg is omitted, undefined is used as the this value.  |

  **Returns S\[\]**

  **Example**

      let someObj = {};
                 let filteredES = entityset.filter((value, index , array)=>{someObj[index]=value}, entityset);

  Overrides Array.filter

- filter(predicate, thisArg?): T\[\]

- Returns the elements of an array that meet the condition specified in a callback function.

  **Parameters**

  | Name      | Type                                | Attributes   | Description                                                                                                                           |
  |-----------|-------------------------------------|--------------|---------------------------------------------------------------------------------------------------------------------------------------|
  | predicate | ((value, index, array) =\> unknown) |              | A function that accepts up to three arguments. The filter method calls the predicate function one time for each element in the array. |
  | thisArg   | any                                 | \<Optional\> | An object to which the this keyword can refer in the predicate function. If thisArg is omitted, undefined is used as the this value.  |

  **Returns T\[\]**

  **Example**

      let someObj = {};
                 let filteredES = entityset.filter((value, index , array)=>{someObj[index]=value}, entityset);

  Overrides Array.filter

###### find

- find\<S\>(predicate, thisArg?): S

- Returns the value of the first element in the array where predicate is true, and undefined otherwise.

  **Type Parameters**

  - **S extends KloEntity**

  **Parameters**

  | Name      | Type                                 | Attributes   | Description                                                                                                                                                                                                                                |
  |-----------|--------------------------------------|--------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  | predicate | ((value, index, obj) =\> value is S) |              | find calls predicate once for each element of the array, in ascending order, until it finds one where predicate returns true. If such an element is found, find immediately returns that element value. Otherwise, find returns undefined. |
  | thisArg   | any                                  | \<Optional\> | If provided, it will be used as the this value for each invocation of predicate. If it is not provided, undefined is used instead.                                                                                                         |

  **Returns S**

  Inherited from Array.find

- find(predicate, thisArg?): T

- **Parameters**

  | Name      | Type                              | Attributes   | Description |
  |-----------|-----------------------------------|--------------|-------------|
  | predicate | ((value, index, obj) =\> unknown) |              | @@@         |
  | thisArg   | any                               | \<Optional\> | @@@         |

  **Returns T**

  Inherited from Array.find

###### findIndex

- findIndex(predicate, thisArg?): number

- Returns the index of the first element in the array where predicate is true, and -1 otherwise.

  **Parameters**

  | Name      | Type                              | Attributes   | Description                                                                                                                                                                                                                                   |
  |-----------|-----------------------------------|--------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  | predicate | ((value, index, obj) =\> unknown) |              | find calls predicate once for each element of the array, in ascending order, until it finds one where predicate returns true. If such an element is found, findIndex immediately returns that element index. Otherwise, findIndex returns -1. |
  | thisArg   | any                               | \<Optional\> | If provided, it will be used as the this value for each invocation of predicate. If it is not provided, undefined is used instead.                                                                                                            |

  **Returns number**

  Inherited from Array.findIndex

###### flat

- flat\<A, D\>(this, depth?): FlatArray\<A, D\>\[\]

- Returns a new array with all sub-array elements concatenated into it recursively up to the specified depth.

  **Type Parameters**

  - **A**

  - **D extends number = 1**

  **Parameters**

  | Name  | Type | Attributes   | Description                 |
  |-------|------|--------------|-----------------------------|
  | this  | A    |              | @@@                         |
  | depth | D    | \<Optional\> | The maximum recursion depth |

  **Returns FlatArray\<A, D\>\[\]**

  Inherited from Array.flat

###### flatMap

- flatMap\<U, This\>(callback, thisArg?): U\[\]

- Calls a defined callback function on each element of an array. Then, flattens the result into a new array. This is identical to a map followed by flat with depth 1.

  **Type Parameters**

  - **U**

  - **This = undefined**

  **Parameters**

  | Name     | Type                                                  | Attributes   | Description                                                                                                                           |
  |----------|-------------------------------------------------------|--------------|---------------------------------------------------------------------------------------------------------------------------------------|
  | callback | ((this, value, index, array) =\> U \| readonly U\[\]) |              | A function that accepts up to three arguments. The flatMap method calls the callback function one time for each element in the array. |
  | thisArg  | This                                                  | \<Optional\> | An object to which the this keyword can refer in the callback function. If thisArg is omitted, undefined is used as the this value.   |

  **Returns U\[\]**

  Inherited from Array.flatMap

###### forEach

- forEach(callbackfn, thisArg?): void

- Performs the specified action for each element in an array.

  **Parameters**

  | Name       | Type                             | Attributes   | Description                                                                                                                           |
  |------------|----------------------------------|--------------|---------------------------------------------------------------------------------------------------------------------------------------|
  | callbackfn | ((value, index, array) =\> void) |              | A function that accepts up to three arguments. forEach calls the callbackfn function one time for each element in the array.          |
  | thisArg    | any                              | \<Optional\> | An object to which the this keyword can refer in the callbackfn function. If thisArg is omitted, undefined is used as the this value. |

  **Returns void**

  Inherited from Array.forEach

###### getObjectType

- getObjectType(): string \| string\[\]

- **Returns string \| string\[\]**

  object types that is set using setObjectGroup or setObjectType method. This will return undefined if no object group is set. This will affect the filter condition of query result.

  **Description**

  gets the object types set for this query using the setObjectGroup or setObjectType.

  **See**

  setObjectGroup for setting the object group for query filter.

  **Example**

      es.setObjectGroup("103");
      let obj = es.getObjectType();
      console.log(obj);// prints all the object types of object group 103 in array

###### getQuery

- getQuery(): KloQuery\<KloEntity\> \| KloQueryImpl

- **Returns KloQuery\<KloEntity\> \| KloQueryImpl**

  the query associated with this entity set.

  **Description**

  This method can be used to get the query associated with the entity set.

  **Example**

      let query = entityset.getQuery();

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

      let query = await entityset.getQueryP("queryid");
      let result= await query.executeP();

###### getRelationData

- getRelationData(parentProxy, relationName): KloEntitySet\<T\>

- FW Internal

  **Parameters**

  | Name         | Type      | Description |
  |--------------|-----------|-------------|
  | parentProxy  | KloEntity | @@@         |
  | relationName | string    | @@@         |

  **Returns KloEntitySet\<T\>**

###### getSharedQueryP

- getSharedQueryP(queryid): Promise\<KloQuery\<KloEntity\>\>

- **Parameters**

  | Name    | Type   | Description                                            |
  |---------|--------|--------------------------------------------------------|
  | queryid | string | query Name or entity name as string for shared flavor. |

  **Returns Promise\<KloQuery\<KloEntity\>\>**

  KloQuery instance.

  **Description**

  To get the query instance of given query in shared flavor, call getSharedQueryP method. Entity can also be used as a query without query modeling. Use entity name as Query name. Fetches data from a single or multiple entities within the same BO.

  **Example**

      let query = await entityset.getSharedQueryP("queryid");
      let result= await query.executeP();

###### getTransaction

- getTransaction(): KloTransaction

- **Returns KloTransaction**

  KloTransaction instance associated with entity set

  **Description**

  returns the KloTransaction associated with entity set

  **See**

  - KloTransaction
  - txn for a shorthand getter for this function.

  **Example**

      let txn = entitySet.getTransaction();
      txn.isDirty();

###### gr

- gr(parentProxy, relationName): KloEntitySet\<T\>

- FW Internal

  **Parameters**

  | Name         | Type      | Description |
  |--------------|-----------|-------------|
  | parentProxy  | KloEntity | @@@         |
  | relationName | string    | @@@         |

  **Returns KloEntitySet\<T\>**

###### grz2o

- grz2o(parentProxy, relationName): any

- FW Internal

  **Parameters**

  | Name         | Type      | Description |
  |--------------|-----------|-------------|
  | parentProxy  | KloEntity | @@@         |
  | relationName | string    | @@@         |

  **Returns any**

###### includes

- includes(searchElement, fromIndex?): boolean

- Determines whether an array includes a certain element, returning true or false as appropriate.

  **Parameters**

  | Name          | Type   | Attributes   | Description                                                               |
  |---------------|--------|--------------|---------------------------------------------------------------------------|
  | searchElement | T      |              | The element to search for.                                                |
  | fromIndex     | number | \<Optional\> | The position in this array at which to begin searching for searchElement. |

  **Returns boolean**

  Inherited from Array.includes

###### indexOf

- indexOf(searchElement, fromIndex?): number

- Returns the index of the first occurrence of a value in an array, or -1 if it is not present.

  **Parameters**

  | Name          | Type   | Attributes   | Description                                                                                          |
  |---------------|--------|--------------|------------------------------------------------------------------------------------------------------|
  | searchElement | T      |              | The value to locate in the array.                                                                    |
  | fromIndex     | number | \<Optional\> | The array index at which to begin the search. If fromIndex is omitted, the search starts at index 0. |

  **Returns number**

  Inherited from Array.indexOf

###### initQ

- initQ(): Promise\<unknown\>

- FW Internal

  **Returns Promise\<unknown\>**

###### join

- join(separator?): string

- Adds all the elements of an array into a string, separated by the specified separator string.

  **Parameters**

  | Name      | Type   | Attributes   | Description                                                                                                                                          |
  |-----------|--------|--------------|------------------------------------------------------------------------------------------------------------------------------------------------------|
  | separator | string | \<Optional\> | A string used to separate one element of the array from the next in the resulting string. If omitted, the array elements are separated with a comma. |

  **Returns string**

  Inherited from Array.join

###### keys

- keys(): IterableIterator\<number\>

- Returns an iterable of keys in the array

  **Returns IterableIterator\<number\>**

  Inherited from Array.keys

###### lastIndexOf

- lastIndexOf(searchElement, fromIndex?): number

- Returns the index of the last occurrence of a specified value in an array, or -1 if it is not present.

  **Parameters**

  | Name          | Type   | Attributes   | Description                                                                                                                      |
  |---------------|--------|--------------|----------------------------------------------------------------------------------------------------------------------------------|
  | searchElement | T      |              | The value to locate in the array.                                                                                                |
  | fromIndex     | number | \<Optional\> | The array index at which to begin searching backward. If fromIndex is omitted, the search starts at the last index in the array. |

  **Returns number**

  Inherited from Array.lastIndexOf

###### localfilter

- localfilter\<S\>(predicate, thisArg?): S\[\]

- **Type Parameters**

  - **S extends KloEntity**

  **Parameters**

  | Name      | Type                                   | Attributes   | Description                                                                                                                           |
  |-----------|----------------------------------------|--------------|---------------------------------------------------------------------------------------------------------------------------------------|
  | predicate | ((value, index, array) =\> value is S) |              | A function that accepts up to three arguments. The filter method calls the predicate function one time for each element in the array. |
  | thisArg   | any                                    | \<Optional\> | An object to which the this keyword can refer in the predicate function. If thisArg is omitted, undefined is used as the this value.  |

  **Returns S\[\]**

  filtered KloEntitySet instance.

  **Description**

  Returns the elements of an array that meet the condition specified in a callback function. All methods of kloEntitySet can be used on the returned. when newEntityP is called, it will add on the called entity set. When deleteP for entity is called it will be removed from the original and all filtered entity set.

  **Example**

      let someObj = {};
                 let filteredES = entityset.filter((value, index , array)=>{someObj[index]=value}, entityset);

- localfilter(predicate, thisArg?): T\[\]

- **Parameters**

  | Name      | Type                                | Attributes   | Description                                                                                                                           |
  |-----------|-------------------------------------|--------------|---------------------------------------------------------------------------------------------------------------------------------------|
  | predicate | ((value, index, array) =\> unknown) |              | A function that accepts up to three arguments. The filter method calls the predicate function one time for each element in the array. |
  | thisArg   | any                                 | \<Optional\> | An object to which the this keyword can refer in the predicate function. If thisArg is omitted, undefined is used as the this value.  |

  **Returns T\[\]**

  filtered KloEntitySet instance.

  **Description**

  Returns the elements of an array that meet the condition specified in a callback function. All methods of kloEntitySet can be used on the returned. when newEntityP is called, it will add on the called entity set. When deleteP for entity is called it will be removed from the original and all filtered entity set.

  **Example**

      let someObj = {};
                 let filteredES = entityset.filter((value, index , array)=>{someObj[index]=value}, entityset);

###### map

- map\<U\>(callbackfn, thisArg?): U\[\]

- Calls a defined callback function on each element of an array, and returns an array that contains the results.

  **Type Parameters**

  - **U**

  **Parameters**

  | Name       | Type                          | Attributes   | Description                                                                                                                           |
  |------------|-------------------------------|--------------|---------------------------------------------------------------------------------------------------------------------------------------|
  | callbackfn | ((value, index, array) =\> U) |              | A function that accepts up to three arguments. The map method calls the callbackfn function one time for each element in the array.   |
  | thisArg    | any                           | \<Optional\> | An object to which the this keyword can refer in the callbackfn function. If thisArg is omitted, undefined is used as the this value. |

  **Returns U\[\]**

  Inherited from Array.map

###### newEntityP

- newEntityP(insertAt?, entityJson?, deepClone?, mappingRule?): Promise\<T\>

- **Parameters**

  | Name        | Type       | Default | Attributes   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
  |-------------|------------|---------|--------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  | insertAt    | number     | 0       |              | at what index newly created entity should be added in the KloEntitySet. By default it adds in the 0th index. For inserting at last provide -1. If the number is greater than array length, the item is inserted at last.                                                                                                                                                                                                                                                                                                                                                                                                         |
  | entityJson  | {}         | {}      |              | valid JSON Representation of Entity or Entity object itself. Object representation can be partial. When JSON / Entity is provided, the property value is looked up, if the property exists, it is copied. Primary key with ID series is ignored. If a non root entity is created, primary keys of parent entity should be provided in the JSON itself. If object belonging to different entity is provided, copying one property with another property can be achieved with mappingRule parameter. All the fields marked internal ID series are populated. All the fields with default values are populated with default values. |
  | deepClone   | boolean    |         | \<Optional\> | whether to copy the relation data of the entity recursively. Entity can have relation to other entities who can have relation with more entities and so on. Thus, when a KloEntity object is provided as entityJson param, it will recursively load all the relations and create in the new entity object. JSON as entityJSON is also supported with deepClone as long as the properties and relations are properly provided.                                                                                                                                                                                                    |
  | mappingRule | string\[\] |         | \<Optional\> | mappingRule is an optional property which can be used for mapping property and relations of a different JSON or entity object. check MappingRules for more information on mapping rules.                                                                                                                                                                                                                                                                                                                                                                                                                                         |

  **Returns Promise\<T\>**

  newly created entity object

  **Description**

  This method creates a new entity object for the specified entity name, and returns the newly created entity object KloEntity. Users can specify the properties data while creating the object. If it is a new child entity it is mandatory to supply the parent entity primary keys. onAfterCreate method of the will be called at the end of newEntityP function execution.

  **See**

  - upsertEntityP for updating if data is already present or create if not.
  - KloTransaction.newEntityP for creating entity with KloTransaction API.

  **Throws**

  KloError instance.

  **Example**

      let ent_1 = await es.newEntityP("d_no_hdr"); // newly entity object is created for d_no_hdr entity.
      ent_1.short_text = "newEntityP API demo";

      let ent_2 = await es.newEntityP("d_no_hdr", {
       short_text: "newEntityP API demo",
       description:"This object is created for entitySet.newEntityP API demo."
      }); // short_text and description is provided in the entityJson object.

      let ent_3 = await es.newEntityP("d_no_hdr", {
       short_text: "newEntityP API demo",
       description:"This object is created for entitySet.newEntityP API demo.",
       item: [
           {"itemid": 1, "count": 45},
           {"itemid": 1, "count": 45, reason: "Item is used for some purpose."}
       ]
      }, true ) // deep clone is provided as true, this will copy the value for entity object of d_no_hdr and also creates entity in item relation with values provided.
      // 2nd parameter entityJson can be both JSON object and entity object.

      let ent_4 = await es.newEntityP("d_no_work_order", {
       short_description: "newEntityP API demo",
       description:"This object is created for entitySet.newEntityP API demo.",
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

###### pop

- pop(): T

- Removes the last element from an array and returns it. If the array is empty, undefined is returned and the array is not modified.

  **Returns T**

  Inherited from Array.pop

###### push

- push(...items): number

- Appends new elements to the end of an array, and returns the new length of the array.

  **Parameters**

  | Name  | Type  | Description                       |
  |-------|-------|-----------------------------------|
  | items | T\[\] | New elements to add to the array. |

  **Returns number**

  Inherited from Array.push

###### reduce

- reduce(callbackfn): T

- Calls the specified callback function for all the elements in an array. The return value of the callback function is the accumulated result, and is provided as an argument in the next call to the callback function.

  **Parameters**

  | Name       | Type                                                       | Description                                                                                                                           |
  |------------|------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------|
  | callbackfn | ((previousValue, currentValue, currentIndex, array) =\> T) | A function that accepts up to four arguments. The reduce method calls the callbackfn function one time for each element in the array. |

  **Returns T**

  Inherited from Array.reduce

- reduce(callbackfn, initialValue): T

- **Parameters**

  | Name         | Type                                                       | Description |
  |--------------|------------------------------------------------------------|-------------|
  | callbackfn   | ((previousValue, currentValue, currentIndex, array) =\> T) | @@@         |
  | initialValue | T                                                          | @@@         |

  **Returns T**

  Inherited from Array.reduce

- reduce\<U\>(callbackfn, initialValue): U

- Calls the specified callback function for all the elements in an array. The return value of the callback function is the accumulated result, and is provided as an argument in the next call to the callback function.

  **Type Parameters**

  - **U**

  **Parameters**

  | Name         | Type                                                       | Description                                                                                                                                                                                      |
  |--------------|------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  | callbackfn   | ((previousValue, currentValue, currentIndex, array) =\> U) | A function that accepts up to four arguments. The reduce method calls the callbackfn function one time for each element in the array.                                                            |
  | initialValue | U                                                          | If initialValue is specified, it is used as the initial value to start the accumulation. The first call to the callbackfn function provides this value as an argument instead of an array value. |

  **Returns U**

  Inherited from Array.reduce

###### reduceRight

- reduceRight(callbackfn): T

- Calls the specified callback function for all the elements in an array, in descending order. The return value of the callback function is the accumulated result, and is provided as an argument in the next call to the callback function.

  **Parameters**

  | Name       | Type                                                       | Description                                                                                                                                |
  |------------|------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------|
  | callbackfn | ((previousValue, currentValue, currentIndex, array) =\> T) | A function that accepts up to four arguments. The reduceRight method calls the callbackfn function one time for each element in the array. |

  **Returns T**

  Inherited from Array.reduceRight

- reduceRight(callbackfn, initialValue): T

- **Parameters**

  | Name         | Type                                                       | Description |
  |--------------|------------------------------------------------------------|-------------|
  | callbackfn   | ((previousValue, currentValue, currentIndex, array) =\> T) | @@@         |
  | initialValue | T                                                          | @@@         |

  **Returns T**

  Inherited from Array.reduceRight

- reduceRight\<U\>(callbackfn, initialValue): U

- Calls the specified callback function for all the elements in an array, in descending order. The return value of the callback function is the accumulated result, and is provided as an argument in the next call to the callback function.

  **Type Parameters**

  - **U**

  **Parameters**

  | Name         | Type                                                       | Description                                                                                                                                                                                      |
  |--------------|------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  | callbackfn   | ((previousValue, currentValue, currentIndex, array) =\> U) | A function that accepts up to four arguments. The reduceRight method calls the callbackfn function one time for each element in the array.                                                       |
  | initialValue | U                                                          | If initialValue is specified, it is used as the initial value to start the accumulation. The first call to the callbackfn function provides this value as an argument instead of an array value. |

  **Returns U**

  Inherited from Array.reduceRight

###### refreshP

- refreshP(deepRefresh?, forceState?): Promise\<KloEntitySet\<KloEntity\>\>

- **Parameters**

  | Name        | Type    | Default | Description                                                                                                                       |
  |-------------|---------|---------|-----------------------------------------------------------------------------------------------------------------------------------|
  | deepRefresh | boolean | false   | boolean value for deep refresh or customized refresh for the relations.                                                           |
  | forceState  | boolean | false   | forceState is used with deep true, if true refreshes the relations even if no entity in the entity set is dirty. default is false |

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  the result entity set

  **Description**

  - Resets the entityset back to the original state. Pulls the updated data from the server discarding all the other changes. This method is similar to KloQuery#refreshP but it is applicable on the entity set.

  **Example**

      console.log(entityset[0].employee_id) //EMP001
      entityset[0].employee_id="EMP002"
      console.log(entityset[0].employee_id) //EMP002
      await entityset.refreshP(true);
      console.log(entityset[0].employee_id) //EMP001
      await entityset.refreshP(true,true); //refreshes the relations even if no entity in the entity set is dirty

###### removeProxy

- removeProxy(p): void

- FW Internal

  **Parameters**

  | Name | Type | Description |
  |------|------|-------------|
  | p    | T    | @@@         |

  **Returns void**

###### repairExpandAll

- repairExpandAll(): Promise\<void\>

- **Returns Promise\<void\>**

  **Description**

  Repairs the expand all functionality for relation entity sets. This is a wrapper function that ensures proper query repair when dealing with expandAll operations on relation entity sets that may have missing query relations.

  **Example**

      await entitySet.repairExpandAll();
      // Now the entity set is properly prepared for expandAll operations
      @private

###### reverse

- reverse(): T\[\]

- Reverses the elements in an array in place. This method mutates the array and returns a reference to the same array.

  **Returns T\[\]**

  Inherited from Array.reverse

###### setObjectGroup

- setObjectGroup(object_grp): KloEntitySet\<T\>

- **Parameters**

  | Name       | Type   | Description                              |
  |------------|--------|------------------------------------------|
  | object_grp | string | the object group to be filtering result. |

  **Returns KloEntitySet\<T\>**

  the entity set instance itself for chained function calling.

  **Description**

  sets the object group for the query. This will be used for filtering the query results, when the query is executed. This will also be used for filtering result set of s_object_type and s_status value help. When object group is provided entries with s_object_type in all the object types of the object group will be the filter condition for the query.

  **See**

  getObjectGroup for getting the object types previously set using setObjectGroup or setObjectType.

  **Example**

      entityset.setObjectGroup("103");
      let result = await entityset.getQuery().executeP();

      // Since setObjectGroup returns the query instance itself. we can call executeP link this too.
      let result = await entityset.setObjectGroup("103").getQuery().executeP();

###### setObjectType

- setObjectType(objectType): KloEntitySet\<T\>

- **Parameters**

  | Name       | Type                 | Description                                                  |
  |------------|----------------------|--------------------------------------------------------------|
  | objectType | string \| string\[\] | object type or list of object types to be set for the query. |

  **Returns KloEntitySet\<T\>**

  the entity set instance itself for chained function calling.

  **Description**

  sets the object type filter for the query instance. Object type or list of object types can be provided. The query result will be filtered based on the provided object type(s).

  **See**

  setObjectGroup for setting the object group for query filter.

  **Example**

      es.setObjectType("M01");
      let objectType = es.getObjectType();
      console.log(objectType);// prints "M01"

      let es = await es.getQuery().executeP();
      es.map(a=>a.s_object_type); // prints "M01" for all the records.

###### shift

- shift(): T

- Removes the first element from an array and returns it. If the array is empty, undefined is returned and the array is not modified.

  **Returns T**

  Inherited from Array.shift

###### slice

- slice(start?, end?): T\[\]

- **Parameters**

  | Name  | Type   | Attributes   | Description                                                                                                                                                                    |
  |-------|--------|--------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  | start | number | \<Optional\> | The beginning index of the specified portion of the array. If start is undefined, then the slice begins at index 0.                                                            |
  | end   | number | \<Optional\> | The end index of the specified portion of the array. This is exclusive of the element at the index 'end'. If end is undefined, then the slice extends to the end of the array. |

  **Returns T\[\]**

  **Description**

  Returns a copy of a section of an array. For both start and end, a negative index can be used to indicate an offset from the end of the array. For example, -2 refers to the second to last element of the array.

  **Example**

      let slicedES = entityset.slice(3, 7);

  Overrides Array.slice

###### some

- some(predicate, thisArg?): boolean

- Determines whether the specified callback function returns true for any element of an array.

  **Parameters**

  | Name      | Type                                | Attributes   | Description                                                                                                                                                                                                                                |
  |-----------|-------------------------------------|--------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  | predicate | ((value, index, array) =\> unknown) |              | A function that accepts up to three arguments. The some method calls the predicate function for each element in the array until the predicate returns a value which is coercible to the Boolean value true, or until the end of the array. |
  | thisArg   | any                                 | \<Optional\> | An object to which the this keyword can refer in the predicate function. If thisArg is omitted, undefined is used as the this value.                                                                                                       |

  **Returns boolean**

  Inherited from Array.some

###### sort

- sort(compareFn?): KloEntitySet\<T\>

- Sorts an array in place. This method mutates the array and returns a reference to the same array.

  **Parameters**

  | Name | Type | Description |
  |---|---|---|
  | compareFn | `(a: T, b: T) => number` (optional) | Function used to determine the order of the elements. It is expected to return a negative value if the first argument is less than the second argument, zero if they are equal, and a positive value otherwise. If omitted, the elements are sorted in ascending, UTF-16 code unit order. |

  **Returns KloEntitySet\<T\>**

  Inherited from Array.sort

###### splice

- splice(start, deleteCount?): T\[\]

- **Parameters**

  | Name        | Type   | Attributes   | Description |
  |-------------|--------|--------------|-------------|
  | start       | number |              | @@@         |
  | deleteCount | number | \<Optional\> | @@@         |

  **Returns T\[\]**

  Overrides Array.splice

- splice(start, deleteCount, ...items): T\[\]

- **Parameters**

  | Name        | Type   | Description                                                                 |
  |-------------|--------|-----------------------------------------------------------------------------|
  | start       | number | The zero-based location in the array from which to start removing elements. |
  | deleteCount | number | The number of elements to remove.                                           |
  | items       | T\[\]  | Elements to insert into the array in place of the deleted elements.         |

  **Returns T\[\]**

  An array containing the elements that were deleted.

  **Description**

  Removes elements from an array and, if necessary, inserts new elements in their place, returning the deleted elements.

  **Example**

      let deletedES = entityset.splice(3, 4);

  Overrides Array.splice

###### toLocaleString

- toLocaleString(): string

- Returns a string representation of an array. The elements are converted to string using their toLocaleString methods.

  **Returns string**

  Inherited from Array.toLocaleString

###### toString

- toString(): string

- Returns a string representation of an array.

  **Returns string**

  Inherited from Array.toString

###### unshift

- unshift(...items): number

- Inserts new elements at the start of an array, and returns the new length of the array.

  **Parameters**

  | Name  | Type  | Description                                   |
  |-------|-------|-----------------------------------------------|
  | items | T\[\] | Elements to insert at the start of the array. |

  **Returns number**

  Inherited from Array.unshift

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

  This method creates a new entity object if not already present. If data is present with same unique fields, it will update the other fields. and returns the newly created / updated entity object KloEntity. If there are duplicate data in DB for the key it will throw duplicate data error. Users can specify the properties data while creating / updating the object. Similarly, All cases for the KloTransaction#createEntityP will be applicable for this method. Note, upsert is expensive method as the data is pulled from database to confirm whether the entity object exists with the unique key. Thus, only use upsertEntityP if you want to update if already present and not create all the time.

  **See**

  - upsertEntityByUniqueKeyP for using the same method in KloEntitySet instance.
  - newEntityP for creating entity instead of upsert.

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

- upsertEntityP(insertAt, EntityJson, deepClone?, mappingRule?): Promise\<T\>

- **Parameters**

  | Name        | Type                          | Attributes   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
  |-------------|-------------------------------|--------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  | insertAt    | number                        |              | at what index newly created entity should be added in the KloEntitySet. By default it adds in the 0th index. For inserting at last provide -1. If the number is greater than array length, the item is inserted at last.                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
  | EntityJson  | string \| Object \| KloEntity |              | valid JSON Representation of Entity or Entity object itself. Object representation can be partial but should contain all the primary fields mandatorily. When JSON / Entity is provided, the property value is looked up, if the property exists, it is copied. Primary key with ID series is ignored. If a non root entity is created, primary keys of parent entity should be provided in the JSON itself. If object belonging to different entity is provided, copying one property with another property can be achieved with mappingRule parameter. All the fields marked internal ID series are populated. All the fields with default values are populated with default values. |
  | deepClone   | boolean                       | \<Optional\> | whether to copy the relation data of the entity recursively. Entity can have relation to other entities who can have relation with more entities and so on. Thus, when a KloEntity object is provided as entityJson param, it will recursively load all the relations and create in the new entity object. JSON as entityJSON is also supported with deepClone as long as the properties and relations are properly provided.                                                                                                                                                                                                                                                          |
  | mappingRule | MappingRules                  | \<Optional\> | mappingRule is an optional property which can be used for mapping property and relations of a different JSON or entity object. check MappingRules for more information on mapping rules. mappingRule will only be applicable if it is create condition, not update condition.                                                                                                                                                                                                                                                                                                                                                                                                          |

  **Returns Promise\<T\>**

  newly created / existing updated entity object

  **Description**

  This method creates a new entity object if not already present. If data is present with same primary fields, it will update the other fields. and returns the newly created / updated entity object KloEntity. Users can specify the properties data while creating / updating the object. Similarly, All cases for the newEntityP will be applicable for this method. Note, upsert is expensive method as the data is pulled from database to confirm whether the entity object exists with the unique key. Thus, only use upsertEntityP if you want to update if already present and not create all the time.

  **See**

  - upsertEntityP for updating if data is already present or create if not.
  - newEntityP for creating entity instead of upsert.

  **Throws**

  KloError instance.

  **Example**

      let ent_1 = await es.upsertEntityP("d_no_hdr"); // newly entity object is created for d_no_hdr entity.
      ent_1.short_text = "upsertEntityP API demo";

      let ent_2 = await es.upsertEntityP("d_no_hdr", {
       short_text: "upsertEntityP API demo",
       description:"This object is created for entitySet.upsertEntityP API demo."
      }); // short_text and description is provided in the entityJson object.

      let ent_3 = await es.upsertEntityP("d_no_hdr", {
       short_text: "upsertEntityP API demo",
       description:"This object is created for entitySet.upsertEntityP API demo.",
       item: [
           {"itemid": 1, "count": 45},
           {"itemid": 1, "count": 45, reason: "Item is used for some purpose."}
       ]
      }, true ) // deep clone is provided as true, this will copy the value for entity object of d_no_hdr and also creates entity in item relation with values provided.
      // 2nd parameter entityJson can be both JSON object and entity object.

      let ent_4 = await es.upsertEntityP("d_no_work_order", {
       short_description: "upsertEntityP API demo",
       description:"This object is created for entitySet.upsertEntityP API demo.",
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

###### values

- values(): IterableIterator\<T\>

- Returns an iterable of values in the array

  **Returns IterableIterator\<T\>**

  Inherited from Array.values

###### from

- from\<T\>(arrayLike): T\[\]

- Creates an array from an array-like object.

  **Type Parameters**

  - **T**

  **Parameters**

  | Name      | Type           | Description                                  |
  |-----------|----------------|----------------------------------------------|
  | arrayLike | ArrayLike\<T\> | An array-like object to convert to an array. |

  **Returns T\[\]**

  Inherited from Array.from

- from\<T, U\>(arrayLike, mapfn, thisArg?): U\[\]

- Creates an array from an iterable object.

  **Type Parameters**

  - **T**

  - **U**

  **Parameters**

  | Name      | Type           | Attributes   | Description                                               |
  |-----------|----------------|--------------|-----------------------------------------------------------|
  | arrayLike | ArrayLike\<T\> |              | An array-like object to convert to an array.              |
  | mapfn     | ((v, k) =\> U) |              | A mapping function to call on every element of the array. |
  | thisArg   | any            | \<Optional\> | Value of 'this' used to invoke the mapfn.                 |

  **Returns U\[\]**

  Inherited from Array.from

- from\<T\>(iterable): T\[\]

- Creates an array from an iterable object.

  **Type Parameters**

  - **T**

  **Parameters**

  | Name     | Type                            | Description                                |
  |----------|---------------------------------|--------------------------------------------|
  | iterable | Iterable\<T\> \| ArrayLike\<T\> | An iterable object to convert to an array. |

  **Returns T\[\]**

  Inherited from Array.from

- from\<T, U\>(iterable, mapfn, thisArg?): U\[\]

- Creates an array from an iterable object.

  **Type Parameters**

  - **T**

  - **U**

  **Parameters**

  | Name     | Type                            | Attributes   | Description                                               |
  |----------|---------------------------------|--------------|-----------------------------------------------------------|
  | iterable | Iterable\<T\> \| ArrayLike\<T\> |              | An iterable object to convert to an array.                |
  | mapfn    | ((v, k) =\> U)                  |              | A mapping function to call on every element of the array. |
  | thisArg  | any                             | \<Optional\> | Value of 'this' used to invoke the mapfn.                 |

  **Returns U\[\]**

  Inherited from Array.from

###### isArray

- isArray(arg): arg is any\[\]

- **Parameters**

  | Name | Type | Description |
  |------|------|-------------|
  | arg  | any  | @@@         |

  **Returns arg is any\[\]**

  Inherited from Array.isArray

###### of

- of\<T\>(...items): T\[\]

- Returns a new array from a set of elements.

  **Type Parameters**

  - **T**

  **Parameters**

  | Name  | Type  | Description                                           |
  |-------|-------|-------------------------------------------------------|
  | items | T\[\] | A set of elements to include in the new array object. |

  **Returns T\[\]**

  Inherited from Array.of
