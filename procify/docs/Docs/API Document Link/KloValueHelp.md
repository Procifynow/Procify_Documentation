---
sidebar_position: 21
sidebar_label: "KloValueHelp"
title: "PROCIFY API: KloValueHelp"
toc_max_heading_level: 3
---

# PROCIFY API: KloValueHelp

## Classes

### Class cacheSuggestionES

##### Constructors

###### constructor

- new cacheSuggestionES(\_dependentFilter, \_filter): cacheSuggestionES

- **Parameters**

  | Name              | Type | Description |
  |-------------------|------|-------------|
  | \_dependentFilter | any  | @@@         |
  | \_filter          | any  | @@@         |

  **Returns cacheSuggestionES**

##### Properties

| Name            | Type         | Default | Attributes   | Description |
|-----------------|--------------|---------|--------------|-------------|
| dependentFilter | any          |         |              | @@@         |
| es              | KloEntitySet | null    |              | @@@         |
| filter          | string       |         |              | @@@         |
| filterCache     | @@@          |         | @@@          |             |
| lastModified    | any          |         |              | @@@         |
| map             | any          |         | @@@          |             |
| promise         | Promise      |         |              | @@@         |
| res             | Function     | null    | \<Optional\> | @@@         |

### Class KloConfigValueHelp

##### Constructors

###### constructor

- new KloConfigValueHelp(propertyName, vhInfo, parentProxy, flavor?, version?, txn?, \_bVh?): KloConfigValueHelp

- FW Internal

  **Parameters**

  | Name         | Type                               | Attributes   | Description |
  |--------------|------------------------------------|--------------|-------------|
  | propertyName | string                             |              | @@@         |
  | vhInfo       | any                                |              | @@@         |
  | parentProxy  | KloEntity \| KloQuery\<KloEntity\> |              | @@@         |
  | flavor       | string                             | \<Optional\> | @@@         |
  | version      | string                             | \<Optional\> | @@@         |
  | txn          | KloTransaction                     | \<Optional\> | @@@         |
  | \_bVh        | KloValueHelp                       | \<Optional\> | @@@         |

  **Returns KloConfigValueHelp**

  Inherited from KloValueHelp.constructor

##### Properties

| Name    | Type           | Description |
|---------|----------------|-------------|
| flavor  | string         | @@@         |
| txn     | KloTransaction | @@@         |
| version | string         | @@@         |

##### Accessors

###### additional_desc

- get additional_desc(): string

- **Returns string**

  **Description**

  method for getting the additional description of the value help

  **Example**

      console.log(valueHelp.additional_desc); // prints additional description

  Inherited from KloValueHelp.additional_desc

- set additional_desc(newValue): void

- **Parameters**

  | Name     | Type   | Description                 |
  |----------|--------|-----------------------------|
  | newValue | string | New additional description. |

  **Returns void**

  **Description**

  method for setting the additional description of the value help

  **Example**

      valueHelp.additional_desc = "additional_desc";

  Inherited from KloValueHelp.additional_desc

###### dependentFilter

- get dependentFilter(): string \| string\[\]

- **Returns string \| string\[\]**

  **Description**

  method for getting the dependent filter set for the value help.

  **Example**

      console.log(valueHelp.dependentFilter);

  Inherited from KloValueHelp.dependentFilter

- set dependentFilter(newVal): void

- **Parameters**

  | Name   | Type                 | Description                     |
  |--------|----------------------|---------------------------------|
  | newVal | string \| string\[\] | New value for dependent filter. |

  **Returns void**

  **Description**

  method for setting the dependent filter dependent filter is used for filtering out the suggestion items. It should be provided creating the value help.

  **Example**

      valueHelp.dependentFilter = "dependant_filter";
               valueHelp.dependentFilter = ["filter1", "filter2"];

  Inherited from KloValueHelp.dependentFilter

###### description

- get description(): string

- **Returns string**

  the display text from the selected item of this value help

  **Description**

  method for getting description property

  **Example**

      console.log(valueHelp.description); // prints the description

  Inherited from KloValueHelp.description

- set description(newValue): void

- **Parameters**

  | Name     | Type   | Description       |
  |----------|--------|-------------------|
  | newValue | string | Description value |

  **Returns void**

  **Description**

  method for setting description property

  **Example**

      valueHelp.description = "some_description";

  Inherited from KloValueHelp.description

###### descriptionFormat

- get descriptionFormat(): string

- **Returns string**

  **Description**

  method for getting the description formation for additional_desc

  **Example**

      console.log(valueHelp.descriptionFormat); // prints description format

  Inherited from KloValueHelp.descriptionFormat

- set descriptionFormat(newValue): void

- **Parameters**

  | Name     | Type   | Description              |
  |----------|--------|--------------------------|
  | newValue | string | Description Format value |

  **Returns void**

  **Description**

  method for setting the description formation for additional_desc

  **Example**

      valueHelp.descriptionFormat = "desc_format";

  Inherited from KloValueHelp.descriptionFormat

###### icon

- get icon(): string

- **Returns string**

  **Description**

  for gettign the value help icon from the selected item

  **Example**

      let icon = valueHelp.icon; // gets value help icon

  Inherited from KloValueHelp.icon

- set icon(newValue): void

- **Parameters**

  | Name     | Type   | Description      |
  |----------|--------|------------------|
  | newValue | string | Value help icon. |

  **Returns void**

  **Description**

  setting the value help icon

  **Example**

      valueHelp.icon = "icon";

  Inherited from KloValueHelp.icon

###### isFWVH

- get isFWVH(): boolean

- property returns true if VH type is VH_TRANSACTION, VH_TRANSACTION_LANG, VH_CONFIG, VH_CONFIG_LANG

  **Returns boolean**

  **Example**

      isVH=valueHelp.isFWVH

  Inherited from KloValueHelp.isFWVH

###### list_desc

- get list_desc(): string

- **Returns string**

  **Description**

  method for getting the list description

  **Example**

      console.log(valueHelp.list_desc);

  Inherited from KloValueHelp.list_desc

- set list_desc(newValue): void

- **Parameters**

  | Name     | Type   | Description           |
  |----------|--------|-----------------------|
  | newValue | string | New list description. |

  **Returns void**

  **Description**

  method for setting the list description

  **Example**

      valueHelp.list_desc = "list_desc";

  Inherited from KloValueHelp.list_desc

###### listdescriptionFormat

- get listdescriptionFormat(): string

- **Returns string**

  **Description**

  method for getting the list description format

  **Example**

      console.log(valueHelp.listdescriptionFormat);

  Inherited from KloValueHelp.listdescriptionFormat

- set listdescriptionFormat(newValue): void

- **Parameters**

  | Name     | Type   | Description                  |
  |----------|--------|------------------------------|
  | newValue | string | New list description format. |

  **Returns void**

  **Description**

  method for setting the list description format

  **Example**

      valueHelp.listdescriptionFormat = "list_desc_format";

  Inherited from KloValueHelp.listdescriptionFormat

###### selectedItem

- get selectedItem(): any

- **Returns any**

  returns the selected item from the value help for the associated entity object.

  **Description**

  When value help is associated with an entity object. The value present for the field will be key of a value help object. Thus the key / description or any other fields can be used from the object. Thus, this method will return the selected item from the value help for the associated entity object.

  **Example**

      console.log(valueHelp.selectedItem);

  Inherited from KloValueHelp.selectedItem

###### suggestionItems

- get suggestionItems(): KloEntitySet\<KloEntity\>

- **Returns KloEntitySet\<KloEntity\>**

  **Description**

  method for getting the suggestion items. This will provide the already loaded suggestion items. For loading the suggestion items use getSuggestionItemsP method.

  **Example**

      console.log(valueHelp.suggestionItems);

  Inherited from KloValueHelp.suggestionItems

###### suggestionItemsFilter

- get suggestionItemsFilter(): string

- **Returns string**

  **Description**

  method for fuzzy filtering the suggestion items. This method gives the existing fuzzy filter set for the value help.

  **Example**

      console.log(valueHelp.suggestionItemsFilter);

  Inherited from KloValueHelp.suggestionItemsFilter

- set suggestionItemsFilter(newVal): void

- **Parameters**

  | Name   | Type   | Description                           |
  |--------|--------|---------------------------------------|
  | newVal | string | Fuzzy filter for the suggestion items |

  **Returns void**

  **Description**

  method for setting the fuzzy filter for the suggestion items. This method sets the fuzzy filter string for the suggestion items.

  **Example**

      valueHelp.suggestionItemsFilter = "suggestion_items_filter";

  Inherited from KloValueHelp.suggestionItemsFilter

###### vhType

- get vhType(): string

- **Returns string**

  Inherited from KloValueHelp.vhType

##### Methods

###### ClearVHItemsCache

- ClearVHItemsCache(SuggestionsKey): void

- **Parameters**

  | Name           | Type   | Description |
  |----------------|--------|-------------|
  | SuggestionsKey | string | @@@         |

  **Returns void**

  Inherited from KloValueHelp.ClearVHItemsCache

###### ClearVHSuggestionCache

- ClearVHSuggestionCache(SuggestionsKey): void

- **Parameters**

  | Name           | Type   | Description |
  |----------------|--------|-------------|
  | SuggestionsKey | string | @@@         |

  **Returns void**

  Inherited from KloValueHelp.ClearVHSuggestionCache

###### addToPendingLoad

- addToPendingLoad(ItemKey): Promise\<void\>

- **Parameters**

  | Name    | Type   | Description |
  |---------|--------|-------------|
  | ItemKey | string | @@@         |

  **Returns Promise\<void\>**

  Inherited from KloValueHelp.addToPendingLoad

###### applyServerSideFiltering

- applyServerSideFiltering(entitySet): Promise\<KloEntitySet\<KloEntity\>\>

- **Parameters**

  | Name      | Type                      | Description |
  |-----------|---------------------------|-------------|
  | entitySet | KloEntitySet\<KloEntity\> | @@@         |

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

###### attachDataChangeHandlers

- attachDataChangeHandlers(fn): void

- **Parameters**

  | Name | Type | Description                                                     |
  |------|------|-----------------------------------------------------------------|
  | fn   | any  | function to be called when the value help is loaded or changed. |

  **Returns void**

  **Description**

  attachDataChangeHandlers can be used to attach a function to be called when the value help is loaded or changed.

  **Example**

      valueHelp.attachDataChangeHandlers(()=>{
                   console.log("value help changed");
               });

  Inherited from KloValueHelp.attachDataChangeHandlers

###### clone

- clone(es): KloEntitySet\<KloEntity\>

- FW Internal

  **Parameters**

  | Name | Type                      | Description |
  |------|---------------------------|-------------|
  | es   | KloEntitySet\<KloEntity\> | @@@         |

  **Returns KloEntitySet\<KloEntity\>**

  Inherited from KloValueHelp.clone

###### extractProperties

- extractProperties(node, data): void

- **Parameters**

  | Name | Type             | Description |
  |------|------------------|-------------|
  | node | IWhereConditions | @@@         |
  | data | any              | @@@         |

  **Returns void**

  Inherited from KloValueHelp.extractProperties

###### fetch

- fetch(): Promise\<any\>

- **Returns Promise\<any\>**

  Promise that resolves to the parent object's entity set

  **Description**

  Gets the parent object's (Entity or Query) associated entity set. This method loads the selected value and ensures that the parent entity set is available. For entity-based value helps, it returns the entity's entity set. For query-based value helps, it returns the query's entity set.

  **Example**

      // For entity-based value help
      let entityData = await entityValueHelp.fetch();

      // For query-based value help
      let queryData = await queryValueHelp.fetch();

  Inherited from KloValueHelp.fetch

###### fireQuery

- fireQuery(modified?): Promise\<KloEntitySet\<KloEntity\>\>

- **Parameters**

  | Name     | Type | Attributes   | Description |
  |----------|------|--------------|-------------|
  | modified | any  | \<Optional\> | @@@         |

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Inherited from KloValueHelp.fireQuery

###### getAdditionalDesc

- getAdditionalDesc(descFormat, selectedItem): string

- **Parameters**

  | Name         | Type   | Description |
  |--------------|--------|-------------|
  | descFormat   | string | @@@         |
  | selectedItem | any    | @@@         |

  **Returns string**

  Inherited from KloValueHelp.getAdditionalDesc

###### getSuggestionItemsFromCache

- getSuggestionItemsFromCache(cacheItem): Promise\<KloEntitySet\<KloEntity\>\>

- **Parameters**

  | Name      | Type | Description |
  |-----------|------|-------------|
  | cacheItem | any  | @@@         |

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Inherited from KloValueHelp.getSuggestionItemsFromCache

###### getSuggestionItemsP

- getSuggestionItemsP(): Promise\<KloEntitySet\<KloEntity\>\>

- **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Promise that resolves to a KloEntitySet containing the suggestion items

  **Description**

  Loads and returns the suggestion items for the value help. This method intelligently manages caching - it returns cached items if already loaded, otherwise it loads the suggestion items based on the configured query and value help type. The method also handles dependent property filtering and fuzzy search filtering.

  **Example**

      // Basic usage
      let suggestionItems = await valueHelp.getSuggestionItemsP();
      suggestionItems.forEach(item => {
          console.log("Key:", item[valueHelp._vhInfo.key]);
          console.log("Display:", item[valueHelp._vhInfo.displaytext]);
      });

      // With filtering
      valueHelp.suggestionItemsFilter = "ABC";
      let filteredItems = await valueHelp.getSuggestionItemsP();

  **See**

  - suggestionItems to get already loaded items without triggering a load
  - suggestionItemsFilter to set filtering criteria

  Inherited from KloValueHelp.getSuggestionItemsP

###### getSuggetionItemsP

- getSuggetionItemsP(): Promise\<KloEntitySet\<KloEntity\>\>

- **Deprecated**

  \<\>

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Inherited from KloValueHelp.getSuggetionItemsP

###### getUniqueKeyForSuggestionItems

- getUniqueKeyForSuggestionItems(): string

- **Returns string**

  Inherited from KloValueHelp.getUniqueKeyForSuggestionItems

###### getVHProviderClass

- getVHProviderClass(): Promise\<KloQueryValueHelp \| KloSavedQueryValueHelp \| KloSystemFieldValueHelp \| KloConfigValueHelp \| KloTransactionValueHelp\>

- **Returns Promise\<KloQueryValueHelp \| KloSavedQueryValueHelp \| KloSystemFieldValueHelp \| KloConfigValueHelp \| KloTransactionValueHelp\>**

  Inherited from KloValueHelp.getVHProviderClass

###### getValueHelpCache

- getValueHelpCache(): Promise\<{  
      Querymap: {};  
      vhItemCache: TimedCache\<string, any\>;  
      vhSuggestionsCache: TimedCache\<string, cacheSuggestionES\>;  
  }\>

- **Returns Promise\<{     Querymap: {};     vhItemCache: TimedCache\<string, any\>;     vhSuggestionsCache: TimedCache\<string, cacheSuggestionES\>; }\>**

  Promise that resolves to an object containing cache structures

  **Description**

  Gets the value help cache objects containing suggestion items and query mappings. This method provides access to the underlying cache structures used by the value help system for performance optimization. Useful for debugging or custom cache management scenarios.

  **Example**

      let cache = await valueHelp.getValueHelpCache();
      console.log("Suggestions cache:", cache.vhSuggestionsCache);
      console.log("Items cache:", cache.vhItemCache);
      console.log("Query mappings:", cache.Querymap);
      @private

  Inherited from KloValueHelp.getValueHelpCache

###### getVhInfoMetada

- getVhInfoMetada(): Promise\<m_value_help_def\>

- **Deprecated**

  \<\>

  **Returns Promise\<m_value_help_def\>**

  Inherited from KloValueHelp.getVhInfoMetada

###### getVhInfoMetadata

- getVhInfoMetadata(): Promise\<m_value_help_def\>

- **Returns Promise\<m_value_help_def\>**

  Promise that resolves to the value help metadata object

  **Description**

  Gets the metadata information for the current value help object. This includes configuration details such as the value help type, key field, display field, query information, and other metadata used to configure the value help behavior.

  **Example**

      let vhInfo = await valueHelp.getVhInfoMetadata();
      console.log("VH Type:", vhInfo.s_object_type);
      console.log("Key field:", vhInfo.key);
      console.log("Display field:", vhInfo.displaytext);
      console.log("Query ID:", vhInfo.r?.queryInfo?.queryid);

  Inherited from KloValueHelp.getVhInfoMetadata

###### initP

- initP(): Promise\<void\>

- **Returns Promise\<void\>**

  **Description**

  awaiting this method will make sure description property getter can be triggered.

  **Example**

      await valueHelp.initP();

  Inherited from KloValueHelp.initP

###### isPermittedValue

- isPermittedValue(keyValue): Promise\<boolean\>

- **Parameters**

  | Name     | Type | Description |
  |----------|------|-------------|
  | keyValue | any  | @@@         |

  **Returns Promise\<boolean\>**

  **Todo**

  implementation pending

  Inherited from KloValueHelp.isPermittedValue

###### loadVhData

- loadVhData(ItemKey): Promise\<any\>

- **Parameters**

  | Name    | Type | Description |
  |---------|------|-------------|
  | ItemKey | any  | @@@         |

  **Returns Promise\<any\>**

  Inherited from KloValueHelp.loadVhData

###### suggestionItemsP

- suggestionItemsP(filter?, dependentFilter?): Promise\<KloEntitySet\<KloEntity\>\>

- **Parameters**

  | Name            | Type   | Attributes   | Description |
  |-----------------|--------|--------------|-------------|
  | filter          | string | \<Optional\> | @@@         |
  | dependentFilter | string | \<Optional\> | @@@         |

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Overrides KloValueHelp.suggestionItemsP

###### updateSuggMap

- updateSuggMap(map, es): any

- **Parameters**

  | Name | Type    | Description |
  |------|---------|-------------|
  | map  | any     | @@@         |
  | es   | any\[\] | @@@         |

  **Returns any**

  Inherited from KloValueHelp.updateSuggMap

###### updateVhItemCache

- updateVhItemCache(entity, s_object_type?): void

- **Parameters**

  | Name          | Type   | Attributes   | Description |
  |---------------|--------|--------------|-------------|
  | entity        | any    |              | @@@         |
  | s_object_type | string | \<Optional\> | @@@         |

  **Returns void**

  Inherited from KloValueHelp.updateVhItemCache

###### updateVhcache

- updateVhcache(entityset, uniqueKey?, isFromExcel?): void

- FW Internal

  **Parameters**

  | Name        | Type                      | Default | Attributes   | Description |
  |-------------|---------------------------|---------|--------------|-------------|
  | entityset   | KloEntitySet\<KloEntity\> |         |              | @@@         |
  | uniqueKey   | string                    |         | \<Optional\> | @@@         |
  | isFromExcel | boolean                   | false   |              | @@@         |

  **Returns void**

  Inherited from KloValueHelp.updateVhcache

###### getValueHelp

- getValueHelp(propertyName, vhInfo, parentProxy, flavor?, version?, txn?): Promise\<KloValueHelp\>

- **Parameters**

  | Name         | Type                               | Attributes   | Description                                                              |
  |--------------|------------------------------------|--------------|--------------------------------------------------------------------------|
  | propertyName | string                             |              | The name of the property for which value help is required                |
  | vhInfo       | any                                |              | Either the value help ID string or a complete value help metadata object |
  | parentProxy  | KloEntity \| KloQuery\<KloEntity\> |              | The entity or query instance that owns the property                      |
  | flavor       | string                             | \<Optional\> | Optional flavor name; if not provided, uses the parent's flavor          |
  | version      | string                             | \<Optional\> | Optional version; if not provided, uses the parent's version             |
  | txn          | KloTransaction                     | \<Optional\> | Optional transaction; if not provided, uses the parent's transaction     |

  **Returns Promise\<KloValueHelp\>**

  Promise that resolves to a fully initialized KloValueHelp instance

  **Description**

  Creates and initializes a value help instance manually for a specified entity property. This static method allows you to create value help objects programmatically when you need to work with value helps outside of the normal entity property binding flow.

  **Example**

      // Create value help for an entity property
      let customerVH = await KloValueHelp.getValueHelp(
          "customer_id",
          "vh_customers",
          orderEntity,
          "sales",
          "1.0",
          transaction
      );

      // Use the value help
      let suggestions = await customerVH.getSuggestionItemsP();

  Inherited from KloValueHelp.getValueHelp

### Class KloQueryValueHelp

##### Constructors

###### constructor

- new KloQueryValueHelp(propertyName, vhInfo, parentProxy, flavor?, version?, txn?, \_bVh?): KloQueryValueHelp

- FW Internal

  **Parameters**

  | Name         | Type                               | Attributes   | Description |
  |--------------|------------------------------------|--------------|-------------|
  | propertyName | string                             |              | @@@         |
  | vhInfo       | any                                |              | @@@         |
  | parentProxy  | KloEntity \| KloQuery\<KloEntity\> |              | @@@         |
  | flavor       | string                             | \<Optional\> | @@@         |
  | version      | string                             | \<Optional\> | @@@         |
  | txn          | KloTransaction                     | \<Optional\> | @@@         |
  | \_bVh        | KloValueHelp                       | \<Optional\> | @@@         |

  **Returns KloQueryValueHelp**

  Inherited from KloValueHelp.constructor

##### Properties

| Name    | Type           | Description |
|---------|----------------|-------------|
| flavor  | string         | @@@         |
| txn     | KloTransaction | @@@         |
| version | string         | @@@         |

##### Accessors

###### additional_desc

- get additional_desc(): string

- **Returns string**

  **Description**

  method for getting the additional description of the value help

  **Example**

      console.log(valueHelp.additional_desc); // prints additional description

  Inherited from KloValueHelp.additional_desc

- set additional_desc(newValue): void

- **Parameters**

  | Name     | Type   | Description                 |
  |----------|--------|-----------------------------|
  | newValue | string | New additional description. |

  **Returns void**

  **Description**

  method for setting the additional description of the value help

  **Example**

      valueHelp.additional_desc = "additional_desc";

  Inherited from KloValueHelp.additional_desc

###### dependentFilter

- get dependentFilter(): string \| string\[\]

- **Returns string \| string\[\]**

  **Description**

  method for getting the dependent filter set for the value help.

  **Example**

      console.log(valueHelp.dependentFilter);

  Inherited from KloValueHelp.dependentFilter

- set dependentFilter(newVal): void

- **Parameters**

  | Name   | Type                 | Description                     |
  |--------|----------------------|---------------------------------|
  | newVal | string \| string\[\] | New value for dependent filter. |

  **Returns void**

  **Description**

  method for setting the dependent filter dependent filter is used for filtering out the suggestion items. It should be provided creating the value help.

  **Example**

      valueHelp.dependentFilter = "dependant_filter";
               valueHelp.dependentFilter = ["filter1", "filter2"];

  Inherited from KloValueHelp.dependentFilter

###### description

- get description(): string

- **Returns string**

  the display text from the selected item of this value help

  **Description**

  method for getting description property

  **Example**

      console.log(valueHelp.description); // prints the description

  Inherited from KloValueHelp.description

- set description(newValue): void

- **Parameters**

  | Name     | Type   | Description       |
  |----------|--------|-------------------|
  | newValue | string | Description value |

  **Returns void**

  **Description**

  method for setting description property

  **Example**

      valueHelp.description = "some_description";

  Inherited from KloValueHelp.description

###### descriptionFormat

- get descriptionFormat(): string

- **Returns string**

  **Description**

  method for getting the description formation for additional_desc

  **Example**

      console.log(valueHelp.descriptionFormat); // prints description format

  Inherited from KloValueHelp.descriptionFormat

- set descriptionFormat(newValue): void

- **Parameters**

  | Name     | Type   | Description              |
  |----------|--------|--------------------------|
  | newValue | string | Description Format value |

  **Returns void**

  **Description**

  method for setting the description formation for additional_desc

  **Example**

      valueHelp.descriptionFormat = "desc_format";

  Inherited from KloValueHelp.descriptionFormat

###### icon

- get icon(): string

- **Returns string**

  **Description**

  for gettign the value help icon from the selected item

  **Example**

      let icon = valueHelp.icon; // gets value help icon

  Inherited from KloValueHelp.icon

- set icon(newValue): void

- **Parameters**

  | Name     | Type   | Description      |
  |----------|--------|------------------|
  | newValue | string | Value help icon. |

  **Returns void**

  **Description**

  setting the value help icon

  **Example**

      valueHelp.icon = "icon";

  Inherited from KloValueHelp.icon

###### isFWVH

- get isFWVH(): boolean

- property returns true if VH type is VH_TRANSACTION, VH_TRANSACTION_LANG, VH_CONFIG, VH_CONFIG_LANG

  **Returns boolean**

  **Example**

      isVH=valueHelp.isFWVH

  Inherited from KloValueHelp.isFWVH

###### list_desc

- get list_desc(): string

- **Returns string**

  **Description**

  method for getting the list description

  **Example**

      console.log(valueHelp.list_desc);

  Inherited from KloValueHelp.list_desc

- set list_desc(newValue): void

- **Parameters**

  | Name     | Type   | Description           |
  |----------|--------|-----------------------|
  | newValue | string | New list description. |

  **Returns void**

  **Description**

  method for setting the list description

  **Example**

      valueHelp.list_desc = "list_desc";

  Inherited from KloValueHelp.list_desc

###### listdescriptionFormat

- get listdescriptionFormat(): string

- **Returns string**

  **Description**

  method for getting the list description format

  **Example**

      console.log(valueHelp.listdescriptionFormat);

  Inherited from KloValueHelp.listdescriptionFormat

- set listdescriptionFormat(newValue): void

- **Parameters**

  | Name     | Type   | Description                  |
  |----------|--------|------------------------------|
  | newValue | string | New list description format. |

  **Returns void**

  **Description**

  method for setting the list description format

  **Example**

      valueHelp.listdescriptionFormat = "list_desc_format";

  Inherited from KloValueHelp.listdescriptionFormat

###### selectedItem

- get selectedItem(): any

- **Returns any**

  returns the selected item from the value help for the associated entity object.

  **Description**

  When value help is associated with an entity object. The value present for the field will be key of a value help object. Thus the key / description or any other fields can be used from the object. Thus, this method will return the selected item from the value help for the associated entity object.

  **Example**

      console.log(valueHelp.selectedItem);

  Inherited from KloValueHelp.selectedItem

###### suggestionItems

- get suggestionItems(): KloEntitySet\<KloEntity\>

- **Returns KloEntitySet\<KloEntity\>**

  **Description**

  method for getting the suggestion items. This will provide the already loaded suggestion items. For loading the suggestion items use getSuggestionItemsP method.

  **Example**

      console.log(valueHelp.suggestionItems);

  Inherited from KloValueHelp.suggestionItems

###### suggestionItemsFilter

- get suggestionItemsFilter(): string

- **Returns string**

  **Description**

  method for fuzzy filtering the suggestion items. This method gives the existing fuzzy filter set for the value help.

  **Example**

      console.log(valueHelp.suggestionItemsFilter);

  Inherited from KloValueHelp.suggestionItemsFilter

- set suggestionItemsFilter(newVal): void

- **Parameters**

  | Name   | Type   | Description                           |
  |--------|--------|---------------------------------------|
  | newVal | string | Fuzzy filter for the suggestion items |

  **Returns void**

  **Description**

  method for setting the fuzzy filter for the suggestion items. This method sets the fuzzy filter string for the suggestion items.

  **Example**

      valueHelp.suggestionItemsFilter = "suggestion_items_filter";

  Inherited from KloValueHelp.suggestionItemsFilter

###### vhType

- get vhType(): string

- **Returns string**

  Inherited from KloValueHelp.vhType

##### Methods

###### ClearVHItemsCache

- ClearVHItemsCache(SuggestionsKey): void

- **Parameters**

  | Name           | Type   | Description |
  |----------------|--------|-------------|
  | SuggestionsKey | string | @@@         |

  **Returns void**

  Inherited from KloValueHelp.ClearVHItemsCache

###### ClearVHSuggestionCache

- ClearVHSuggestionCache(SuggestionsKey): void

- **Parameters**

  | Name           | Type   | Description |
  |----------------|--------|-------------|
  | SuggestionsKey | string | @@@         |

  **Returns void**

  Inherited from KloValueHelp.ClearVHSuggestionCache

###### addToPendingLoad

- addToPendingLoad(ItemKey): Promise\<void\>

- **Parameters**

  | Name    | Type   | Description |
  |---------|--------|-------------|
  | ItemKey | string | @@@         |

  **Returns Promise\<void\>**

  Inherited from KloValueHelp.addToPendingLoad

###### attachDataChangeHandlers

- attachDataChangeHandlers(fn): void

- **Parameters**

  | Name | Type | Description                                                     |
  |------|------|-----------------------------------------------------------------|
  | fn   | any  | function to be called when the value help is loaded or changed. |

  **Returns void**

  **Description**

  attachDataChangeHandlers can be used to attach a function to be called when the value help is loaded or changed.

  **Example**

      valueHelp.attachDataChangeHandlers(()=>{
                   console.log("value help changed");
               });

  Inherited from KloValueHelp.attachDataChangeHandlers

###### clone

- clone(es): KloEntitySet\<KloEntity\>

- FW Internal

  **Parameters**

  | Name | Type                      | Description |
  |------|---------------------------|-------------|
  | es   | KloEntitySet\<KloEntity\> | @@@         |

  **Returns KloEntitySet\<KloEntity\>**

  Inherited from KloValueHelp.clone

###### extractProperties

- extractProperties(node, data): void

- **Parameters**

  | Name | Type             | Description |
  |------|------------------|-------------|
  | node | IWhereConditions | @@@         |
  | data | any              | @@@         |

  **Returns void**

  Inherited from KloValueHelp.extractProperties

###### fetch

- fetch(): Promise\<any\>

- **Returns Promise\<any\>**

  Promise that resolves to the parent object's entity set

  **Description**

  Gets the parent object's (Entity or Query) associated entity set. This method loads the selected value and ensures that the parent entity set is available. For entity-based value helps, it returns the entity's entity set. For query-based value helps, it returns the query's entity set.

  **Example**

      // For entity-based value help
      let entityData = await entityValueHelp.fetch();

      // For query-based value help
      let queryData = await queryValueHelp.fetch();

  Inherited from KloValueHelp.fetch

###### fireQuery

- fireQuery(modified?): Promise\<KloEntitySet\<KloEntity\>\>

- **Parameters**

  | Name     | Type | Attributes   | Description |
  |----------|------|--------------|-------------|
  | modified | any  | \<Optional\> | @@@         |

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Inherited from KloValueHelp.fireQuery

###### getAdditionalDesc

- getAdditionalDesc(descFormat, selectedItem): string

- **Parameters**

  | Name         | Type   | Description |
  |--------------|--------|-------------|
  | descFormat   | string | @@@         |
  | selectedItem | any    | @@@         |

  **Returns string**

  Inherited from KloValueHelp.getAdditionalDesc

###### getSuggestionItemsFromCache

- getSuggestionItemsFromCache(cacheItem): Promise\<KloEntitySet\<KloEntity\>\>

- **Parameters**

  | Name      | Type | Description |
  |-----------|------|-------------|
  | cacheItem | any  | @@@         |

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Inherited from KloValueHelp.getSuggestionItemsFromCache

###### getSuggestionItemsP

- getSuggestionItemsP(): Promise\<KloEntitySet\<KloEntity\>\>

- **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Promise that resolves to a KloEntitySet containing the suggestion items

  **Description**

  Loads and returns the suggestion items for the value help. This method intelligently manages caching - it returns cached items if already loaded, otherwise it loads the suggestion items based on the configured query and value help type. The method also handles dependent property filtering and fuzzy search filtering.

  **Example**

      // Basic usage
      let suggestionItems = await valueHelp.getSuggestionItemsP();
      suggestionItems.forEach(item => {
          console.log("Key:", item[valueHelp._vhInfo.key]);
          console.log("Display:", item[valueHelp._vhInfo.displaytext]);
      });

      // With filtering
      valueHelp.suggestionItemsFilter = "ABC";
      let filteredItems = await valueHelp.getSuggestionItemsP();

  **See**

  - suggestionItems to get already loaded items without triggering a load
  - suggestionItemsFilter to set filtering criteria

  Inherited from KloValueHelp.getSuggestionItemsP

###### getSuggetionItemsP

- getSuggetionItemsP(): Promise\<KloEntitySet\<KloEntity\>\>

- **Deprecated**

  \<\>

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Inherited from KloValueHelp.getSuggetionItemsP

###### getUniqueKeyForSuggestionItems

- getUniqueKeyForSuggestionItems(): string

- **Returns string**

  Inherited from KloValueHelp.getUniqueKeyForSuggestionItems

###### getVHProviderClass

- getVHProviderClass(): Promise\<KloQueryValueHelp \| KloSavedQueryValueHelp \| KloSystemFieldValueHelp \| KloConfigValueHelp \| KloTransactionValueHelp\>

- **Returns Promise\<KloQueryValueHelp \| KloSavedQueryValueHelp \| KloSystemFieldValueHelp \| KloConfigValueHelp \| KloTransactionValueHelp\>**

  Inherited from KloValueHelp.getVHProviderClass

###### getValueHelpCache

- getValueHelpCache(): Promise\<{  
      Querymap: {};  
      vhItemCache: TimedCache\<string, any\>;  
      vhSuggestionsCache: TimedCache\<string, cacheSuggestionES\>;  
  }\>

- **Returns Promise\<{     Querymap: {};     vhItemCache: TimedCache\<string, any\>;     vhSuggestionsCache: TimedCache\<string, cacheSuggestionES\>; }\>**

  Promise that resolves to an object containing cache structures

  **Description**

  Gets the value help cache objects containing suggestion items and query mappings. This method provides access to the underlying cache structures used by the value help system for performance optimization. Useful for debugging or custom cache management scenarios.

  **Example**

      let cache = await valueHelp.getValueHelpCache();
      console.log("Suggestions cache:", cache.vhSuggestionsCache);
      console.log("Items cache:", cache.vhItemCache);
      console.log("Query mappings:", cache.Querymap);
      @private

  Inherited from KloValueHelp.getValueHelpCache

###### getVhInfoMetada

- getVhInfoMetada(): Promise\<m_value_help_def\>

- **Deprecated**

  \<\>

  **Returns Promise\<m_value_help_def\>**

  Inherited from KloValueHelp.getVhInfoMetada

###### getVhInfoMetadata

- getVhInfoMetadata(): Promise\<m_value_help_def\>

- **Returns Promise\<m_value_help_def\>**

  Promise that resolves to the value help metadata object

  **Description**

  Gets the metadata information for the current value help object. This includes configuration details such as the value help type, key field, display field, query information, and other metadata used to configure the value help behavior.

  **Example**

      let vhInfo = await valueHelp.getVhInfoMetadata();
      console.log("VH Type:", vhInfo.s_object_type);
      console.log("Key field:", vhInfo.key);
      console.log("Display field:", vhInfo.displaytext);
      console.log("Query ID:", vhInfo.r?.queryInfo?.queryid);

  Inherited from KloValueHelp.getVhInfoMetadata

###### initP

- initP(): Promise\<void\>

- **Returns Promise\<void\>**

  **Description**

  awaiting this method will make sure description property getter can be triggered.

  **Example**

      await valueHelp.initP();

  Inherited from KloValueHelp.initP

###### isPermittedValue

- isPermittedValue(keyValue): Promise\<boolean\>

- **Parameters**

  | Name     | Type | Description |
  |----------|------|-------------|
  | keyValue | any  | @@@         |

  **Returns Promise\<boolean\>**

  **Todo**

  implementation pending

  Inherited from KloValueHelp.isPermittedValue

###### loadVhData

- loadVhData(ItemKey): Promise\<any\>

- **Parameters**

  | Name    | Type | Description |
  |---------|------|-------------|
  | ItemKey | any  | @@@         |

  **Returns Promise\<any\>**

  Inherited from KloValueHelp.loadVhData

###### suggestionItemsP

- suggestionItemsP(): Promise\<KloEntitySet\<KloEntity\>\>

- **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Inherited from KloValueHelp.suggestionItemsP

###### updateSuggMap

- updateSuggMap(map, es): any

- **Parameters**

  | Name | Type    | Description |
  |------|---------|-------------|
  | map  | any     | @@@         |
  | es   | any\[\] | @@@         |

  **Returns any**

  Inherited from KloValueHelp.updateSuggMap

###### updateVhItemCache

- updateVhItemCache(entity, s_object_type?): void

- **Parameters**

  | Name          | Type   | Attributes   | Description |
  |---------------|--------|--------------|-------------|
  | entity        | any    |              | @@@         |
  | s_object_type | string | \<Optional\> | @@@         |

  **Returns void**

  Inherited from KloValueHelp.updateVhItemCache

###### updateVhcache

- updateVhcache(entityset, uniqueKey?, isFromExcel?): void

- FW Internal

  **Parameters**

  | Name        | Type                      | Default | Attributes   | Description |
  |-------------|---------------------------|---------|--------------|-------------|
  | entityset   | KloEntitySet\<KloEntity\> |         |              | @@@         |
  | uniqueKey   | string                    |         | \<Optional\> | @@@         |
  | isFromExcel | boolean                   | false   |              | @@@         |

  **Returns void**

  Inherited from KloValueHelp.updateVhcache

###### getValueHelp

- getValueHelp(propertyName, vhInfo, parentProxy, flavor?, version?, txn?): Promise\<KloValueHelp\>

- **Parameters**

  | Name         | Type                               | Attributes   | Description                                                              |
  |--------------|------------------------------------|--------------|--------------------------------------------------------------------------|
  | propertyName | string                             |              | The name of the property for which value help is required                |
  | vhInfo       | any                                |              | Either the value help ID string or a complete value help metadata object |
  | parentProxy  | KloEntity \| KloQuery\<KloEntity\> |              | The entity or query instance that owns the property                      |
  | flavor       | string                             | \<Optional\> | Optional flavor name; if not provided, uses the parent's flavor          |
  | version      | string                             | \<Optional\> | Optional version; if not provided, uses the parent's version             |
  | txn          | KloTransaction                     | \<Optional\> | Optional transaction; if not provided, uses the parent's transaction     |

  **Returns Promise\<KloValueHelp\>**

  Promise that resolves to a fully initialized KloValueHelp instance

  **Description**

  Creates and initializes a value help instance manually for a specified entity property. This static method allows you to create value help objects programmatically when you need to work with value helps outside of the normal entity property binding flow.

  **Example**

      // Create value help for an entity property
      let customerVH = await KloValueHelp.getValueHelp(
          "customer_id",
          "vh_customers",
          orderEntity,
          "sales",
          "1.0",
          transaction
      );

      // Use the value help
      let suggestions = await customerVH.getSuggestionItemsP();

  Inherited from KloValueHelp.getValueHelp

### Class KloSavedQueryValueHelp

##### Constructors

###### constructor

- new KloSavedQueryValueHelp(propertyName, vhInfo, parentProxy, flavor?, version?, txn?, \_bVh?): KloSavedQueryValueHelp

- FW Internal

  **Parameters**

  | Name         | Type                               | Attributes   | Description |
  |--------------|------------------------------------|--------------|-------------|
  | propertyName | string                             |              | @@@         |
  | vhInfo       | any                                |              | @@@         |
  | parentProxy  | KloEntity \| KloQuery\<KloEntity\> |              | @@@         |
  | flavor       | string                             | \<Optional\> | @@@         |
  | version      | string                             | \<Optional\> | @@@         |
  | txn          | KloTransaction                     | \<Optional\> | @@@         |
  | \_bVh        | KloValueHelp                       | \<Optional\> | @@@         |

  **Returns KloSavedQueryValueHelp**

  Inherited from KloValueHelp.constructor

##### Properties

| Name    | Type           | Description |
|---------|----------------|-------------|
| flavor  | string         | @@@         |
| txn     | KloTransaction | @@@         |
| version | string         | @@@         |

##### Accessors

###### additional_desc

- get additional_desc(): string

- **Returns string**

  **Description**

  method for getting the additional description of the value help

  **Example**

      console.log(valueHelp.additional_desc); // prints additional description

  Inherited from KloValueHelp.additional_desc

- set additional_desc(newValue): void

- **Parameters**

  | Name     | Type   | Description                 |
  |----------|--------|-----------------------------|
  | newValue | string | New additional description. |

  **Returns void**

  **Description**

  method for setting the additional description of the value help

  **Example**

      valueHelp.additional_desc = "additional_desc";

  Inherited from KloValueHelp.additional_desc

###### dependentFilter

- get dependentFilter(): string \| string\[\]

- **Returns string \| string\[\]**

  **Description**

  method for getting the dependent filter set for the value help.

  **Example**

      console.log(valueHelp.dependentFilter);

  Inherited from KloValueHelp.dependentFilter

- set dependentFilter(newVal): void

- **Parameters**

  | Name   | Type                 | Description                     |
  |--------|----------------------|---------------------------------|
  | newVal | string \| string\[\] | New value for dependent filter. |

  **Returns void**

  **Description**

  method for setting the dependent filter dependent filter is used for filtering out the suggestion items. It should be provided creating the value help.

  **Example**

      valueHelp.dependentFilter = "dependant_filter";
               valueHelp.dependentFilter = ["filter1", "filter2"];

  Inherited from KloValueHelp.dependentFilter

###### description

- get description(): string

- **Returns string**

  the display text from the selected item of this value help

  **Description**

  method for getting description property

  **Example**

      console.log(valueHelp.description); // prints the description

  Inherited from KloValueHelp.description

- set description(newValue): void

- **Parameters**

  | Name     | Type   | Description       |
  |----------|--------|-------------------|
  | newValue | string | Description value |

  **Returns void**

  **Description**

  method for setting description property

  **Example**

      valueHelp.description = "some_description";

  Inherited from KloValueHelp.description

###### descriptionFormat

- get descriptionFormat(): string

- **Returns string**

  **Description**

  method for getting the description formation for additional_desc

  **Example**

      console.log(valueHelp.descriptionFormat); // prints description format

  Inherited from KloValueHelp.descriptionFormat

- set descriptionFormat(newValue): void

- **Parameters**

  | Name     | Type   | Description              |
  |----------|--------|--------------------------|
  | newValue | string | Description Format value |

  **Returns void**

  **Description**

  method for setting the description formation for additional_desc

  **Example**

      valueHelp.descriptionFormat = "desc_format";

  Inherited from KloValueHelp.descriptionFormat

###### icon

- get icon(): string

- **Returns string**

  **Description**

  for gettign the value help icon from the selected item

  **Example**

      let icon = valueHelp.icon; // gets value help icon

  Inherited from KloValueHelp.icon

- set icon(newValue): void

- **Parameters**

  | Name     | Type   | Description      |
  |----------|--------|------------------|
  | newValue | string | Value help icon. |

  **Returns void**

  **Description**

  setting the value help icon

  **Example**

      valueHelp.icon = "icon";

  Inherited from KloValueHelp.icon

###### isFWVH

- get isFWVH(): boolean

- property returns true if VH type is VH_TRANSACTION, VH_TRANSACTION_LANG, VH_CONFIG, VH_CONFIG_LANG

  **Returns boolean**

  **Example**

      isVH=valueHelp.isFWVH

  Inherited from KloValueHelp.isFWVH

###### list_desc

- get list_desc(): string

- **Returns string**

  **Description**

  method for getting the list description

  **Example**

      console.log(valueHelp.list_desc);

  Inherited from KloValueHelp.list_desc

- set list_desc(newValue): void

- **Parameters**

  | Name     | Type   | Description           |
  |----------|--------|-----------------------|
  | newValue | string | New list description. |

  **Returns void**

  **Description**

  method for setting the list description

  **Example**

      valueHelp.list_desc = "list_desc";

  Inherited from KloValueHelp.list_desc

###### listdescriptionFormat

- get listdescriptionFormat(): string

- **Returns string**

  **Description**

  method for getting the list description format

  **Example**

      console.log(valueHelp.listdescriptionFormat);

  Inherited from KloValueHelp.listdescriptionFormat

- set listdescriptionFormat(newValue): void

- **Parameters**

  | Name     | Type   | Description                  |
  |----------|--------|------------------------------|
  | newValue | string | New list description format. |

  **Returns void**

  **Description**

  method for setting the list description format

  **Example**

      valueHelp.listdescriptionFormat = "list_desc_format";

  Inherited from KloValueHelp.listdescriptionFormat

###### selectedItem

- get selectedItem(): any

- **Returns any**

  returns the selected item from the value help for the associated entity object.

  **Description**

  When value help is associated with an entity object. The value present for the field will be key of a value help object. Thus the key / description or any other fields can be used from the object. Thus, this method will return the selected item from the value help for the associated entity object.

  **Example**

      console.log(valueHelp.selectedItem);

  Inherited from KloValueHelp.selectedItem

###### suggestionItems

- get suggestionItems(): KloEntitySet\<KloEntity\>

- **Returns KloEntitySet\<KloEntity\>**

  **Description**

  method for getting the suggestion items. This will provide the already loaded suggestion items. For loading the suggestion items use getSuggestionItemsP method.

  **Example**

      console.log(valueHelp.suggestionItems);

  Inherited from KloValueHelp.suggestionItems

###### suggestionItemsFilter

- get suggestionItemsFilter(): string

- **Returns string**

  **Description**

  method for fuzzy filtering the suggestion items. This method gives the existing fuzzy filter set for the value help.

  **Example**

      console.log(valueHelp.suggestionItemsFilter);

  Inherited from KloValueHelp.suggestionItemsFilter

- set suggestionItemsFilter(newVal): void

- **Parameters**

  | Name   | Type   | Description                           |
  |--------|--------|---------------------------------------|
  | newVal | string | Fuzzy filter for the suggestion items |

  **Returns void**

  **Description**

  method for setting the fuzzy filter for the suggestion items. This method sets the fuzzy filter string for the suggestion items.

  **Example**

      valueHelp.suggestionItemsFilter = "suggestion_items_filter";

  Inherited from KloValueHelp.suggestionItemsFilter

###### vhType

- get vhType(): string

- **Returns string**

  Inherited from KloValueHelp.vhType

##### Methods

###### ClearVHItemsCache

- ClearVHItemsCache(SuggestionsKey): void

- **Parameters**

  | Name           | Type   | Description |
  |----------------|--------|-------------|
  | SuggestionsKey | string | @@@         |

  **Returns void**

  Inherited from KloValueHelp.ClearVHItemsCache

###### ClearVHSuggestionCache

- ClearVHSuggestionCache(SuggestionsKey): void

- **Parameters**

  | Name           | Type   | Description |
  |----------------|--------|-------------|
  | SuggestionsKey | string | @@@         |

  **Returns void**

  Inherited from KloValueHelp.ClearVHSuggestionCache

###### addToPendingLoad

- addToPendingLoad(ItemKey): Promise\<void\>

- **Parameters**

  | Name    | Type   | Description |
  |---------|--------|-------------|
  | ItemKey | string | @@@         |

  **Returns Promise\<void\>**

  Inherited from KloValueHelp.addToPendingLoad

###### attachDataChangeHandlers

- attachDataChangeHandlers(fn): void

- **Parameters**

  | Name | Type | Description                                                     |
  |------|------|-----------------------------------------------------------------|
  | fn   | any  | function to be called when the value help is loaded or changed. |

  **Returns void**

  **Description**

  attachDataChangeHandlers can be used to attach a function to be called when the value help is loaded or changed.

  **Example**

      valueHelp.attachDataChangeHandlers(()=>{
                   console.log("value help changed");
               });

  Inherited from KloValueHelp.attachDataChangeHandlers

###### clone

- clone(es): KloEntitySet\<KloEntity\>

- FW Internal

  **Parameters**

  | Name | Type                      | Description |
  |------|---------------------------|-------------|
  | es   | KloEntitySet\<KloEntity\> | @@@         |

  **Returns KloEntitySet\<KloEntity\>**

  Inherited from KloValueHelp.clone

###### extractProperties

- extractProperties(node, data): void

- **Parameters**

  | Name | Type             | Description |
  |------|------------------|-------------|
  | node | IWhereConditions | @@@         |
  | data | any              | @@@         |

  **Returns void**

  Inherited from KloValueHelp.extractProperties

###### fetch

- fetch(): Promise\<any\>

- **Returns Promise\<any\>**

  Promise that resolves to the parent object's entity set

  **Description**

  Gets the parent object's (Entity or Query) associated entity set. This method loads the selected value and ensures that the parent entity set is available. For entity-based value helps, it returns the entity's entity set. For query-based value helps, it returns the query's entity set.

  **Example**

      // For entity-based value help
      let entityData = await entityValueHelp.fetch();

      // For query-based value help
      let queryData = await queryValueHelp.fetch();

  Inherited from KloValueHelp.fetch

###### fireQuery

- fireQuery(modified?): Promise\<KloEntitySet\<KloEntity\>\>

- **Parameters**

  | Name     | Type | Attributes   | Description |
  |----------|------|--------------|-------------|
  | modified | any  | \<Optional\> | @@@         |

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Inherited from KloValueHelp.fireQuery

###### getAdditionalDesc

- getAdditionalDesc(descFormat, selectedItem): string

- **Parameters**

  | Name         | Type   | Description |
  |--------------|--------|-------------|
  | descFormat   | string | @@@         |
  | selectedItem | any    | @@@         |

  **Returns string**

  Inherited from KloValueHelp.getAdditionalDesc

###### getSuggestionItemsFromCache

- getSuggestionItemsFromCache(cacheItem): Promise\<KloEntitySet\<KloEntity\>\>

- **Parameters**

  | Name      | Type | Description |
  |-----------|------|-------------|
  | cacheItem | any  | @@@         |

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Inherited from KloValueHelp.getSuggestionItemsFromCache

###### getSuggestionItemsP

- getSuggestionItemsP(): Promise\<KloEntitySet\<KloEntity\>\>

- **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Promise that resolves to a KloEntitySet containing the suggestion items

  **Description**

  Loads and returns the suggestion items for the value help. This method intelligently manages caching - it returns cached items if already loaded, otherwise it loads the suggestion items based on the configured query and value help type. The method also handles dependent property filtering and fuzzy search filtering.

  **Example**

      // Basic usage
      let suggestionItems = await valueHelp.getSuggestionItemsP();
      suggestionItems.forEach(item => {
          console.log("Key:", item[valueHelp._vhInfo.key]);
          console.log("Display:", item[valueHelp._vhInfo.displaytext]);
      });

      // With filtering
      valueHelp.suggestionItemsFilter = "ABC";
      let filteredItems = await valueHelp.getSuggestionItemsP();

  **See**

  - suggestionItems to get already loaded items without triggering a load
  - suggestionItemsFilter to set filtering criteria

  Inherited from KloValueHelp.getSuggestionItemsP

###### getSuggetionItemsP

- getSuggetionItemsP(): Promise\<KloEntitySet\<KloEntity\>\>

- **Deprecated**

  \<\>

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Inherited from KloValueHelp.getSuggetionItemsP

###### getUniqueKeyForSuggestionItems

- getUniqueKeyForSuggestionItems(): string

- **Returns string**

  Inherited from KloValueHelp.getUniqueKeyForSuggestionItems

###### getVHProviderClass

- getVHProviderClass(): Promise\<KloQueryValueHelp \| KloSavedQueryValueHelp \| KloSystemFieldValueHelp \| KloConfigValueHelp \| KloTransactionValueHelp\>

- **Returns Promise\<KloQueryValueHelp \| KloSavedQueryValueHelp \| KloSystemFieldValueHelp \| KloConfigValueHelp \| KloTransactionValueHelp\>**

  Inherited from KloValueHelp.getVHProviderClass

###### getValueHelpCache

- getValueHelpCache(): Promise\<{  
      Querymap: {};  
      vhItemCache: TimedCache\<string, any\>;  
      vhSuggestionsCache: TimedCache\<string, cacheSuggestionES\>;  
  }\>

- **Returns Promise\<{     Querymap: {};     vhItemCache: TimedCache\<string, any\>;     vhSuggestionsCache: TimedCache\<string, cacheSuggestionES\>; }\>**

  Promise that resolves to an object containing cache structures

  **Description**

  Gets the value help cache objects containing suggestion items and query mappings. This method provides access to the underlying cache structures used by the value help system for performance optimization. Useful for debugging or custom cache management scenarios.

  **Example**

      let cache = await valueHelp.getValueHelpCache();
      console.log("Suggestions cache:", cache.vhSuggestionsCache);
      console.log("Items cache:", cache.vhItemCache);
      console.log("Query mappings:", cache.Querymap);
      @private

  Inherited from KloValueHelp.getValueHelpCache

###### getVhInfoMetada

- getVhInfoMetada(): Promise\<m_value_help_def\>

- **Deprecated**

  \<\>

  **Returns Promise\<m_value_help_def\>**

  Inherited from KloValueHelp.getVhInfoMetada

###### getVhInfoMetadata

- getVhInfoMetadata(): Promise\<m_value_help_def\>

- **Returns Promise\<m_value_help_def\>**

  Promise that resolves to the value help metadata object

  **Description**

  Gets the metadata information for the current value help object. This includes configuration details such as the value help type, key field, display field, query information, and other metadata used to configure the value help behavior.

  **Example**

      let vhInfo = await valueHelp.getVhInfoMetadata();
      console.log("VH Type:", vhInfo.s_object_type);
      console.log("Key field:", vhInfo.key);
      console.log("Display field:", vhInfo.displaytext);
      console.log("Query ID:", vhInfo.r?.queryInfo?.queryid);

  Inherited from KloValueHelp.getVhInfoMetadata

###### initP

- initP(): Promise\<void\>

- **Returns Promise\<void\>**

  **Description**

  awaiting this method will make sure description property getter can be triggered.

  **Example**

      await valueHelp.initP();

  Inherited from KloValueHelp.initP

###### isPermittedValue

- isPermittedValue(keyValue): Promise\<boolean\>

- **Parameters**

  | Name     | Type | Description |
  |----------|------|-------------|
  | keyValue | any  | @@@         |

  **Returns Promise\<boolean\>**

  **Todo**

  implementation pending

  Inherited from KloValueHelp.isPermittedValue

###### loadVhData

- loadVhData(ItemKey): Promise\<any\>

- **Parameters**

  | Name    | Type | Description |
  |---------|------|-------------|
  | ItemKey | any  | @@@         |

  **Returns Promise\<any\>**

  Inherited from KloValueHelp.loadVhData

###### suggestionItemsP

- suggestionItemsP(): Promise\<KloEntitySet\<KloEntity\>\>

- **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Inherited from KloValueHelp.suggestionItemsP

###### updateSuggMap

- updateSuggMap(map, es): any

- **Parameters**

  | Name | Type    | Description |
  |------|---------|-------------|
  | map  | any     | @@@         |
  | es   | any\[\] | @@@         |

  **Returns any**

  Inherited from KloValueHelp.updateSuggMap

###### updateVhItemCache

- updateVhItemCache(entity, s_object_type?): void

- **Parameters**

  | Name          | Type   | Attributes   | Description |
  |---------------|--------|--------------|-------------|
  | entity        | any    |              | @@@         |
  | s_object_type | string | \<Optional\> | @@@         |

  **Returns void**

  Inherited from KloValueHelp.updateVhItemCache

###### updateVhcache

- updateVhcache(entityset, uniqueKey?, isFromExcel?): void

- FW Internal

  **Parameters**

  | Name        | Type                      | Default | Attributes   | Description |
  |-------------|---------------------------|---------|--------------|-------------|
  | entityset   | KloEntitySet\<KloEntity\> |         |              | @@@         |
  | uniqueKey   | string                    |         | \<Optional\> | @@@         |
  | isFromExcel | boolean                   | false   |              | @@@         |

  **Returns void**

  Inherited from KloValueHelp.updateVhcache

###### getValueHelp

- getValueHelp(propertyName, vhInfo, parentProxy, flavor?, version?, txn?): Promise\<KloValueHelp\>

- **Parameters**

  | Name         | Type                               | Attributes   | Description                                                              |
  |--------------|------------------------------------|--------------|--------------------------------------------------------------------------|
  | propertyName | string                             |              | The name of the property for which value help is required                |
  | vhInfo       | any                                |              | Either the value help ID string or a complete value help metadata object |
  | parentProxy  | KloEntity \| KloQuery\<KloEntity\> |              | The entity or query instance that owns the property                      |
  | flavor       | string                             | \<Optional\> | Optional flavor name; if not provided, uses the parent's flavor          |
  | version      | string                             | \<Optional\> | Optional version; if not provided, uses the parent's version             |
  | txn          | KloTransaction                     | \<Optional\> | Optional transaction; if not provided, uses the parent's transaction     |

  **Returns Promise\<KloValueHelp\>**

  Promise that resolves to a fully initialized KloValueHelp instance

  **Description**

  Creates and initializes a value help instance manually for a specified entity property. This static method allows you to create value help objects programmatically when you need to work with value helps outside of the normal entity property binding flow.

  **Example**

      // Create value help for an entity property
      let customerVH = await KloValueHelp.getValueHelp(
          "customer_id",
          "vh_customers",
          orderEntity,
          "sales",
          "1.0",
          transaction
      );

      // Use the value help
      let suggestions = await customerVH.getSuggestionItemsP();

  Inherited from KloValueHelp.getValueHelp

### Class KloSystemFieldValueHelp

##### Constructors

###### constructor

- new KloSystemFieldValueHelp(propertyName, vhInfo, parentProxy, flavor?, version?, txn?, \_bVh?): KloSystemFieldValueHelp

- FW Internal

  **Parameters**

  | Name         | Type                               | Attributes   | Description |
  |--------------|------------------------------------|--------------|-------------|
  | propertyName | string                             |              | @@@         |
  | vhInfo       | any                                |              | @@@         |
  | parentProxy  | KloEntity \| KloQuery\<KloEntity\> |              | @@@         |
  | flavor       | string                             | \<Optional\> | @@@         |
  | version      | string                             | \<Optional\> | @@@         |
  | txn          | KloTransaction                     | \<Optional\> | @@@         |
  | \_bVh        | KloValueHelp                       | \<Optional\> | @@@         |

  **Returns KloSystemFieldValueHelp**

  Inherited from KloValueHelp.constructor

##### Properties

| Name    | Type           | Description |
|---------|----------------|-------------|
| flavor  | string         | @@@         |
| txn     | KloTransaction | @@@         |
| version | string         | @@@         |

##### Accessors

###### additional_desc

- get additional_desc(): string

- **Returns string**

  **Description**

  method for getting the additional description of the value help

  **Example**

      console.log(valueHelp.additional_desc); // prints additional description

  Inherited from KloValueHelp.additional_desc

- set additional_desc(newValue): void

- **Parameters**

  | Name     | Type   | Description                 |
  |----------|--------|-----------------------------|
  | newValue | string | New additional description. |

  **Returns void**

  **Description**

  method for setting the additional description of the value help

  **Example**

      valueHelp.additional_desc = "additional_desc";

  Inherited from KloValueHelp.additional_desc

###### dependentFilter

- get dependentFilter(): string \| string\[\]

- **Returns string \| string\[\]**

  **Description**

  method for getting the dependent filter set for the value help.

  **Example**

      console.log(valueHelp.dependentFilter);

  Inherited from KloValueHelp.dependentFilter

- set dependentFilter(newVal): void

- **Parameters**

  | Name   | Type                 | Description                     |
  |--------|----------------------|---------------------------------|
  | newVal | string \| string\[\] | New value for dependent filter. |

  **Returns void**

  **Description**

  method for setting the dependent filter dependent filter is used for filtering out the suggestion items. It should be provided creating the value help.

  **Example**

      valueHelp.dependentFilter = "dependant_filter";
               valueHelp.dependentFilter = ["filter1", "filter2"];

  Inherited from KloValueHelp.dependentFilter

###### description

- get description(): string

- **Returns string**

  the display text from the selected item of this value help

  **Description**

  method for getting description property

  **Example**

      console.log(valueHelp.description); // prints the description

  Inherited from KloValueHelp.description

- set description(newValue): void

- **Parameters**

  | Name     | Type   | Description       |
  |----------|--------|-------------------|
  | newValue | string | Description value |

  **Returns void**

  **Description**

  method for setting description property

  **Example**

      valueHelp.description = "some_description";

  Inherited from KloValueHelp.description

###### descriptionFormat

- get descriptionFormat(): string

- **Returns string**

  **Description**

  method for getting the description formation for additional_desc

  **Example**

      console.log(valueHelp.descriptionFormat); // prints description format

  Inherited from KloValueHelp.descriptionFormat

- set descriptionFormat(newValue): void

- **Parameters**

  | Name     | Type   | Description              |
  |----------|--------|--------------------------|
  | newValue | string | Description Format value |

  **Returns void**

  **Description**

  method for setting the description formation for additional_desc

  **Example**

      valueHelp.descriptionFormat = "desc_format";

  Inherited from KloValueHelp.descriptionFormat

###### icon

- get icon(): string

- **Returns string**

  **Description**

  for gettign the value help icon from the selected item

  **Example**

      let icon = valueHelp.icon; // gets value help icon

  Inherited from KloValueHelp.icon

- set icon(newValue): void

- **Parameters**

  | Name     | Type   | Description      |
  |----------|--------|------------------|
  | newValue | string | Value help icon. |

  **Returns void**

  **Description**

  setting the value help icon

  **Example**

      valueHelp.icon = "icon";

  Inherited from KloValueHelp.icon

###### isFWVH

- get isFWVH(): boolean

- property returns true if VH type is VH_TRANSACTION, VH_TRANSACTION_LANG, VH_CONFIG, VH_CONFIG_LANG

  **Returns boolean**

  **Example**

      isVH=valueHelp.isFWVH

  Inherited from KloValueHelp.isFWVH

###### list_desc

- get list_desc(): string

- **Returns string**

  **Description**

  method for getting the list description

  **Example**

      console.log(valueHelp.list_desc);

  Inherited from KloValueHelp.list_desc

- set list_desc(newValue): void

- **Parameters**

  | Name     | Type   | Description           |
  |----------|--------|-----------------------|
  | newValue | string | New list description. |

  **Returns void**

  **Description**

  method for setting the list description

  **Example**

      valueHelp.list_desc = "list_desc";

  Inherited from KloValueHelp.list_desc

###### listdescriptionFormat

- get listdescriptionFormat(): string

- **Returns string**

  **Description**

  method for getting the list description format

  **Example**

      console.log(valueHelp.listdescriptionFormat);

  Inherited from KloValueHelp.listdescriptionFormat

- set listdescriptionFormat(newValue): void

- **Parameters**

  | Name     | Type   | Description                  |
  |----------|--------|------------------------------|
  | newValue | string | New list description format. |

  **Returns void**

  **Description**

  method for setting the list description format

  **Example**

      valueHelp.listdescriptionFormat = "list_desc_format";

  Inherited from KloValueHelp.listdescriptionFormat

###### selectedItem

- get selectedItem(): any

- **Returns any**

  returns the selected item from the value help for the associated entity object.

  **Description**

  When value help is associated with an entity object. The value present for the field will be key of a value help object. Thus the key / description or any other fields can be used from the object. Thus, this method will return the selected item from the value help for the associated entity object.

  **Example**

      console.log(valueHelp.selectedItem);

  Inherited from KloValueHelp.selectedItem

###### suggestionItems

- get suggestionItems(): KloEntitySet\<KloEntity\>

- **Returns KloEntitySet\<KloEntity\>**

  **Description**

  method for getting the suggestion items. This will provide the already loaded suggestion items. For loading the suggestion items use getSuggestionItemsP method.

  **Example**

      console.log(valueHelp.suggestionItems);

  Inherited from KloValueHelp.suggestionItems

###### suggestionItemsFilter

- get suggestionItemsFilter(): string

- **Returns string**

  **Description**

  method for fuzzy filtering the suggestion items. This method gives the existing fuzzy filter set for the value help.

  **Example**

      console.log(valueHelp.suggestionItemsFilter);

  Inherited from KloValueHelp.suggestionItemsFilter

- set suggestionItemsFilter(newVal): void

- **Parameters**

  | Name   | Type   | Description                           |
  |--------|--------|---------------------------------------|
  | newVal | string | Fuzzy filter for the suggestion items |

  **Returns void**

  **Description**

  method for setting the fuzzy filter for the suggestion items. This method sets the fuzzy filter string for the suggestion items.

  **Example**

      valueHelp.suggestionItemsFilter = "suggestion_items_filter";

  Inherited from KloValueHelp.suggestionItemsFilter

###### vhType

- get vhType(): string

- **Returns string**

  Inherited from KloValueHelp.vhType

##### Methods

###### ClearVHItemsCache

- ClearVHItemsCache(SuggestionsKey): void

- **Parameters**

  | Name           | Type   | Description |
  |----------------|--------|-------------|
  | SuggestionsKey | string | @@@         |

  **Returns void**

  Inherited from KloValueHelp.ClearVHItemsCache

###### ClearVHSuggestionCache

- ClearVHSuggestionCache(SuggestionsKey): void

- **Parameters**

  | Name           | Type   | Description |
  |----------------|--------|-------------|
  | SuggestionsKey | string | @@@         |

  **Returns void**

  Inherited from KloValueHelp.ClearVHSuggestionCache

###### addToPendingLoad

- addToPendingLoad(ItemKey): Promise\<void\>

- **Parameters**

  | Name    | Type   | Description |
  |---------|--------|-------------|
  | ItemKey | string | @@@         |

  **Returns Promise\<void\>**

  Overrides KloValueHelp.addToPendingLoad

###### attachDataChangeHandlers

- attachDataChangeHandlers(fn): void

- **Parameters**

  | Name | Type | Description                                                     |
  |------|------|-----------------------------------------------------------------|
  | fn   | any  | function to be called when the value help is loaded or changed. |

  **Returns void**

  **Description**

  attachDataChangeHandlers can be used to attach a function to be called when the value help is loaded or changed.

  **Example**

      valueHelp.attachDataChangeHandlers(()=>{
                   console.log("value help changed");
               });

  Inherited from KloValueHelp.attachDataChangeHandlers

###### clone

- clone(es): KloEntitySet\<KloEntity\>

- FW Internal

  **Parameters**

  | Name | Type                      | Description |
  |------|---------------------------|-------------|
  | es   | KloEntitySet\<KloEntity\> | @@@         |

  **Returns KloEntitySet\<KloEntity\>**

  Inherited from KloValueHelp.clone

###### extractProperties

- extractProperties(node, data): void

- **Parameters**

  | Name | Type             | Description |
  |------|------------------|-------------|
  | node | IWhereConditions | @@@         |
  | data | any              | @@@         |

  **Returns void**

  Inherited from KloValueHelp.extractProperties

###### fetch

- fetch(): Promise\<any\>

- **Returns Promise\<any\>**

  Promise that resolves to the parent object's entity set

  **Description**

  Gets the parent object's (Entity or Query) associated entity set. This method loads the selected value and ensures that the parent entity set is available. For entity-based value helps, it returns the entity's entity set. For query-based value helps, it returns the query's entity set.

  **Example**

      // For entity-based value help
      let entityData = await entityValueHelp.fetch();

      // For query-based value help
      let queryData = await queryValueHelp.fetch();

  Inherited from KloValueHelp.fetch

###### fireQuery

- fireQuery(modified?): Promise\<KloEntitySet\<KloEntity\>\>

- **Parameters**

  | Name     | Type | Attributes   | Description |
  |----------|------|--------------|-------------|
  | modified | any  | \<Optional\> | @@@         |

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Inherited from KloValueHelp.fireQuery

###### getAdditionalDesc

- getAdditionalDesc(descFormat, selectedItem): string

- **Parameters**

  | Name         | Type   | Description |
  |--------------|--------|-------------|
  | descFormat   | string | @@@         |
  | selectedItem | any    | @@@         |

  **Returns string**

  Inherited from KloValueHelp.getAdditionalDesc

###### getCachedSystemValueHelp

- getCachedSystemValueHelp(dataCache): Promise\<KloEntitySet\<any\>\>

- FW Internal

  **Parameters**

  | Name      | Type              | Description |
  |-----------|-------------------|-------------|
  | dataCache | cacheSuggestionES | @@@         |

  **Returns Promise\<KloEntitySet\<any\>\>**

###### getSuggestionItemsFromCache

- getSuggestionItemsFromCache(cacheItem): Promise\<KloEntitySet\<any\>\>

- **Parameters**

  | Name      | Type | Description |
  |-----------|------|-------------|
  | cacheItem | any  | @@@         |

  **Returns Promise\<KloEntitySet\<any\>\>**

  Overrides KloValueHelp.getSuggestionItemsFromCache

###### getSuggestionItemsP

- getSuggestionItemsP(): Promise\<KloEntitySet\<KloEntity\>\>

- **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Promise that resolves to a KloEntitySet containing the suggestion items

  **Description**

  Loads and returns the suggestion items for the value help. This method intelligently manages caching - it returns cached items if already loaded, otherwise it loads the suggestion items based on the configured query and value help type. The method also handles dependent property filtering and fuzzy search filtering.

  **Example**

      // Basic usage
      let suggestionItems = await valueHelp.getSuggestionItemsP();
      suggestionItems.forEach(item => {
          console.log("Key:", item[valueHelp._vhInfo.key]);
          console.log("Display:", item[valueHelp._vhInfo.displaytext]);
      });

      // With filtering
      valueHelp.suggestionItemsFilter = "ABC";
      let filteredItems = await valueHelp.getSuggestionItemsP();

  **See**

  - suggestionItems to get already loaded items without triggering a load
  - suggestionItemsFilter to set filtering criteria

  Inherited from KloValueHelp.getSuggestionItemsP

###### getSuggetionItemsP

- getSuggetionItemsP(): Promise\<KloEntitySet\<KloEntity\>\>

- **Deprecated**

  \<\>

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Inherited from KloValueHelp.getSuggetionItemsP

###### getUniqueKeyForSuggestionItems

- getUniqueKeyForSuggestionItems(): string

- **Returns string**

  Inherited from KloValueHelp.getUniqueKeyForSuggestionItems

###### getVHProviderClass

- getVHProviderClass(): Promise\<KloQueryValueHelp \| KloSavedQueryValueHelp \| KloSystemFieldValueHelp \| KloConfigValueHelp \| KloTransactionValueHelp\>

- **Returns Promise\<KloQueryValueHelp \| KloSavedQueryValueHelp \| KloSystemFieldValueHelp \| KloConfigValueHelp \| KloTransactionValueHelp\>**

  Inherited from KloValueHelp.getVHProviderClass

###### getValueHelpCache

- getValueHelpCache(): Promise\<{  
      Querymap: {};  
      vhItemCache: TimedCache\<string, any\>;  
      vhSuggestionsCache: TimedCache\<string, cacheSuggestionES\>;  
  }\>

- **Returns Promise\<{     Querymap: {};     vhItemCache: TimedCache\<string, any\>;     vhSuggestionsCache: TimedCache\<string, cacheSuggestionES\>; }\>**

  Promise that resolves to an object containing cache structures

  **Description**

  Gets the value help cache objects containing suggestion items and query mappings. This method provides access to the underlying cache structures used by the value help system for performance optimization. Useful for debugging or custom cache management scenarios.

  **Example**

      let cache = await valueHelp.getValueHelpCache();
      console.log("Suggestions cache:", cache.vhSuggestionsCache);
      console.log("Items cache:", cache.vhItemCache);
      console.log("Query mappings:", cache.Querymap);
      @private

  Inherited from KloValueHelp.getValueHelpCache

###### getVhInfoMetada

- getVhInfoMetada(): Promise\<m_value_help_def\>

- **Deprecated**

  \<\>

  **Returns Promise\<m_value_help_def\>**

  Inherited from KloValueHelp.getVhInfoMetada

###### getVhInfoMetadata

- getVhInfoMetadata(): Promise\<m_value_help_def\>

- **Returns Promise\<m_value_help_def\>**

  Promise that resolves to the value help metadata object

  **Description**

  Gets the metadata information for the current value help object. This includes configuration details such as the value help type, key field, display field, query information, and other metadata used to configure the value help behavior.

  **Example**

      let vhInfo = await valueHelp.getVhInfoMetadata();
      console.log("VH Type:", vhInfo.s_object_type);
      console.log("Key field:", vhInfo.key);
      console.log("Display field:", vhInfo.displaytext);
      console.log("Query ID:", vhInfo.r?.queryInfo?.queryid);

  Inherited from KloValueHelp.getVhInfoMetadata

###### initP

- initP(): Promise\<void\>

- **Returns Promise\<void\>**

  **Description**

  awaiting this method will make sure description property getter can be triggered.

  **Example**

      await valueHelp.initP();

  Inherited from KloValueHelp.initP

###### isPermittedValue

- isPermittedValue(keyValue): Promise\<boolean\>

- **Parameters**

  | Name     | Type | Description |
  |----------|------|-------------|
  | keyValue | any  | @@@         |

  **Returns Promise\<boolean\>**

  **Todo**

  implementation pending

  Inherited from KloValueHelp.isPermittedValue

###### loadVhData

- loadVhData(ItemKey): Promise\<any\>

- **Parameters**

  | Name    | Type | Description |
  |---------|------|-------------|
  | ItemKey | any  | @@@         |

  **Returns Promise\<any\>**

  Inherited from KloValueHelp.loadVhData

###### suggestionItemsP

- suggestionItemsP(filter?, dependentFilter?): Promise\<KloEntitySet\<KloEntity\>\>

- **Parameters**

  | Name            | Type   | Attributes   | Description |
  |-----------------|--------|--------------|-------------|
  | filter          | string | \<Optional\> | @@@         |
  | dependentFilter | string | \<Optional\> | @@@         |

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Overrides KloValueHelp.suggestionItemsP

###### updateSuggMap

- updateSuggMap(map, es): any

- **Parameters**

  | Name | Type    | Description |
  |------|---------|-------------|
  | map  | any     | @@@         |
  | es   | any\[\] | @@@         |

  **Returns any**

  Inherited from KloValueHelp.updateSuggMap

###### updateVhItemCache

- updateVhItemCache(entity, s_object_type?): void

- **Parameters**

  | Name          | Type   | Attributes   | Description |
  |---------------|--------|--------------|-------------|
  | entity        | any    |              | @@@         |
  | s_object_type | string | \<Optional\> | @@@         |

  **Returns void**

  Inherited from KloValueHelp.updateVhItemCache

###### updateVhcache

- updateVhcache(entityset, uniqueKey?, isFromExcel?): void

- FW Internal

  **Parameters**

  | Name        | Type                      | Default | Attributes   | Description |
  |-------------|---------------------------|---------|--------------|-------------|
  | entityset   | KloEntitySet\<KloEntity\> |         |              | @@@         |
  | uniqueKey   | string                    |         | \<Optional\> | @@@         |
  | isFromExcel | boolean                   | false   |              | @@@         |

  **Returns void**

  Inherited from KloValueHelp.updateVhcache

###### getValueHelp

- getValueHelp(propertyName, vhInfo, parentProxy, flavor?, version?, txn?): Promise\<KloValueHelp\>

- **Parameters**

  | Name         | Type                               | Attributes   | Description                                                              |
  |--------------|------------------------------------|--------------|--------------------------------------------------------------------------|
  | propertyName | string                             |              | The name of the property for which value help is required                |
  | vhInfo       | any                                |              | Either the value help ID string or a complete value help metadata object |
  | parentProxy  | KloEntity \| KloQuery\<KloEntity\> |              | The entity or query instance that owns the property                      |
  | flavor       | string                             | \<Optional\> | Optional flavor name; if not provided, uses the parent's flavor          |
  | version      | string                             | \<Optional\> | Optional version; if not provided, uses the parent's version             |
  | txn          | KloTransaction                     | \<Optional\> | Optional transaction; if not provided, uses the parent's transaction     |

  **Returns Promise\<KloValueHelp\>**

  Promise that resolves to a fully initialized KloValueHelp instance

  **Description**

  Creates and initializes a value help instance manually for a specified entity property. This static method allows you to create value help objects programmatically when you need to work with value helps outside of the normal entity property binding flow.

  **Example**

      // Create value help for an entity property
      let customerVH = await KloValueHelp.getValueHelp(
          "customer_id",
          "vh_customers",
          orderEntity,
          "sales",
          "1.0",
          transaction
      );

      // Use the value help
      let suggestions = await customerVH.getSuggestionItemsP();

  Inherited from KloValueHelp.getValueHelp

### Class KloTransactionValueHelp

##### Constructors

###### constructor

- new KloTransactionValueHelp(propertyName, vhInfo, parentProxy, flavor?, version?, txn?, \_bVh?): KloTransactionValueHelp

- FW Internal

  **Parameters**

  | Name         | Type                               | Attributes   | Description |
  |--------------|------------------------------------|--------------|-------------|
  | propertyName | string                             |              | @@@         |
  | vhInfo       | any                                |              | @@@         |
  | parentProxy  | KloEntity \| KloQuery\<KloEntity\> |              | @@@         |
  | flavor       | string                             | \<Optional\> | @@@         |
  | version      | string                             | \<Optional\> | @@@         |
  | txn          | KloTransaction                     | \<Optional\> | @@@         |
  | \_bVh        | KloValueHelp                       | \<Optional\> | @@@         |

  **Returns KloTransactionValueHelp**

  Inherited from KloValueHelp.constructor

##### Properties

| Name    | Type           | Description |
|---------|----------------|-------------|
| flavor  | string         | @@@         |
| txn     | KloTransaction | @@@         |
| version | string         | @@@         |

##### Accessors

###### additional_desc

- get additional_desc(): string

- **Returns string**

  **Description**

  method for getting the additional description of the value help

  **Example**

      console.log(valueHelp.additional_desc); // prints additional description

  Inherited from KloValueHelp.additional_desc

- set additional_desc(newValue): void

- **Parameters**

  | Name     | Type   | Description                 |
  |----------|--------|-----------------------------|
  | newValue | string | New additional description. |

  **Returns void**

  **Description**

  method for setting the additional description of the value help

  **Example**

      valueHelp.additional_desc = "additional_desc";

  Inherited from KloValueHelp.additional_desc

###### dependentFilter

- get dependentFilter(): string \| string\[\]

- **Returns string \| string\[\]**

  **Description**

  method for getting the dependent filter set for the value help.

  **Example**

      console.log(valueHelp.dependentFilter);

  Inherited from KloValueHelp.dependentFilter

- set dependentFilter(newVal): void

- **Parameters**

  | Name   | Type                 | Description                     |
  |--------|----------------------|---------------------------------|
  | newVal | string \| string\[\] | New value for dependent filter. |

  **Returns void**

  **Description**

  method for setting the dependent filter dependent filter is used for filtering out the suggestion items. It should be provided creating the value help.

  **Example**

      valueHelp.dependentFilter = "dependant_filter";
               valueHelp.dependentFilter = ["filter1", "filter2"];

  Inherited from KloValueHelp.dependentFilter

###### description

- get description(): string

- **Returns string**

  the display text from the selected item of this value help

  **Description**

  method for getting description property

  **Example**

      console.log(valueHelp.description); // prints the description

  Inherited from KloValueHelp.description

- set description(newValue): void

- **Parameters**

  | Name     | Type   | Description       |
  |----------|--------|-------------------|
  | newValue | string | Description value |

  **Returns void**

  **Description**

  method for setting description property

  **Example**

      valueHelp.description = "some_description";

  Inherited from KloValueHelp.description

###### descriptionFormat

- get descriptionFormat(): string

- **Returns string**

  **Description**

  method for getting the description formation for additional_desc

  **Example**

      console.log(valueHelp.descriptionFormat); // prints description format

  Inherited from KloValueHelp.descriptionFormat

- set descriptionFormat(newValue): void

- **Parameters**

  | Name     | Type   | Description              |
  |----------|--------|--------------------------|
  | newValue | string | Description Format value |

  **Returns void**

  **Description**

  method for setting the description formation for additional_desc

  **Example**

      valueHelp.descriptionFormat = "desc_format";

  Inherited from KloValueHelp.descriptionFormat

###### icon

- get icon(): string

- **Returns string**

  **Description**

  for gettign the value help icon from the selected item

  **Example**

      let icon = valueHelp.icon; // gets value help icon

  Inherited from KloValueHelp.icon

- set icon(newValue): void

- **Parameters**

  | Name     | Type   | Description      |
  |----------|--------|------------------|
  | newValue | string | Value help icon. |

  **Returns void**

  **Description**

  setting the value help icon

  **Example**

      valueHelp.icon = "icon";

  Inherited from KloValueHelp.icon

###### isFWVH

- get isFWVH(): boolean

- property returns true if VH type is VH_TRANSACTION, VH_TRANSACTION_LANG, VH_CONFIG, VH_CONFIG_LANG

  **Returns boolean**

  **Example**

      isVH=valueHelp.isFWVH

  Inherited from KloValueHelp.isFWVH

###### list_desc

- get list_desc(): string

- **Returns string**

  **Description**

  method for getting the list description

  **Example**

      console.log(valueHelp.list_desc);

  Inherited from KloValueHelp.list_desc

- set list_desc(newValue): void

- **Parameters**

  | Name     | Type   | Description           |
  |----------|--------|-----------------------|
  | newValue | string | New list description. |

  **Returns void**

  **Description**

  method for setting the list description

  **Example**

      valueHelp.list_desc = "list_desc";

  Inherited from KloValueHelp.list_desc

###### listdescriptionFormat

- get listdescriptionFormat(): string

- **Returns string**

  **Description**

  method for getting the list description format

  **Example**

      console.log(valueHelp.listdescriptionFormat);

  Inherited from KloValueHelp.listdescriptionFormat

- set listdescriptionFormat(newValue): void

- **Parameters**

  | Name     | Type   | Description                  |
  |----------|--------|------------------------------|
  | newValue | string | New list description format. |

  **Returns void**

  **Description**

  method for setting the list description format

  **Example**

      valueHelp.listdescriptionFormat = "list_desc_format";

  Inherited from KloValueHelp.listdescriptionFormat

###### selectedItem

- get selectedItem(): any

- **Returns any**

  returns the selected item from the value help for the associated entity object.

  **Description**

  When value help is associated with an entity object. The value present for the field will be key of a value help object. Thus the key / description or any other fields can be used from the object. Thus, this method will return the selected item from the value help for the associated entity object.

  **Example**

      console.log(valueHelp.selectedItem);

  Inherited from KloValueHelp.selectedItem

###### suggestionItems

- get suggestionItems(): KloEntitySet\<KloEntity\>

- **Returns KloEntitySet\<KloEntity\>**

  **Description**

  method for getting the suggestion items. This will provide the already loaded suggestion items. For loading the suggestion items use getSuggestionItemsP method.

  **Example**

      console.log(valueHelp.suggestionItems);

  Inherited from KloValueHelp.suggestionItems

###### suggestionItemsFilter

- get suggestionItemsFilter(): string

- **Returns string**

  **Description**

  method for fuzzy filtering the suggestion items. This method gives the existing fuzzy filter set for the value help.

  **Example**

      console.log(valueHelp.suggestionItemsFilter);

  Inherited from KloValueHelp.suggestionItemsFilter

- set suggestionItemsFilter(newVal): void

- **Parameters**

  | Name   | Type   | Description                           |
  |--------|--------|---------------------------------------|
  | newVal | string | Fuzzy filter for the suggestion items |

  **Returns void**

  **Description**

  method for setting the fuzzy filter for the suggestion items. This method sets the fuzzy filter string for the suggestion items.

  **Example**

      valueHelp.suggestionItemsFilter = "suggestion_items_filter";

  Inherited from KloValueHelp.suggestionItemsFilter

###### vhType

- get vhType(): string

- **Returns string**

  Inherited from KloValueHelp.vhType

##### Methods

###### ClearVHItemsCache

- ClearVHItemsCache(SuggestionsKey): void

- **Parameters**

  | Name           | Type   | Description |
  |----------------|--------|-------------|
  | SuggestionsKey | string | @@@         |

  **Returns void**

  Inherited from KloValueHelp.ClearVHItemsCache

###### ClearVHSuggestionCache

- ClearVHSuggestionCache(SuggestionsKey): void

- **Parameters**

  | Name           | Type   | Description |
  |----------------|--------|-------------|
  | SuggestionsKey | string | @@@         |

  **Returns void**

  Inherited from KloValueHelp.ClearVHSuggestionCache

###### addToPendingLoad

- addToPendingLoad(ItemKey): Promise\<void\>

- **Parameters**

  | Name    | Type   | Description |
  |---------|--------|-------------|
  | ItemKey | string | @@@         |

  **Returns Promise\<void\>**

  Inherited from KloValueHelp.addToPendingLoad

###### attachDataChangeHandlers

- attachDataChangeHandlers(fn): void

- **Parameters**

  | Name | Type | Description                                                     |
  |------|------|-----------------------------------------------------------------|
  | fn   | any  | function to be called when the value help is loaded or changed. |

  **Returns void**

  **Description**

  attachDataChangeHandlers can be used to attach a function to be called when the value help is loaded or changed.

  **Example**

      valueHelp.attachDataChangeHandlers(()=>{
                   console.log("value help changed");
               });

  Inherited from KloValueHelp.attachDataChangeHandlers

###### clone

- clone(es): KloEntitySet\<KloEntity\>

- FW Internal

  **Parameters**

  | Name | Type                      | Description |
  |------|---------------------------|-------------|
  | es   | KloEntitySet\<KloEntity\> | @@@         |

  **Returns KloEntitySet\<KloEntity\>**

  Inherited from KloValueHelp.clone

###### extractProperties

- extractProperties(node, data): void

- **Parameters**

  | Name | Type             | Description |
  |------|------------------|-------------|
  | node | IWhereConditions | @@@         |
  | data | any              | @@@         |

  **Returns void**

  Inherited from KloValueHelp.extractProperties

###### fetch

- fetch(): Promise\<any\>

- **Returns Promise\<any\>**

  Promise that resolves to the parent object's entity set

  **Description**

  Gets the parent object's (Entity or Query) associated entity set. This method loads the selected value and ensures that the parent entity set is available. For entity-based value helps, it returns the entity's entity set. For query-based value helps, it returns the query's entity set.

  **Example**

      // For entity-based value help
      let entityData = await entityValueHelp.fetch();

      // For query-based value help
      let queryData = await queryValueHelp.fetch();

  Inherited from KloValueHelp.fetch

###### fireQuery

- fireQuery(modified?): Promise\<KloEntitySet\<KloEntity\>\>

- **Parameters**

  | Name     | Type | Attributes   | Description |
  |----------|------|--------------|-------------|
  | modified | any  | \<Optional\> | @@@         |

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Inherited from KloValueHelp.fireQuery

###### getAdditionalDesc

- getAdditionalDesc(descFormat, selectedItem): string

- **Parameters**

  | Name         | Type   | Description |
  |--------------|--------|-------------|
  | descFormat   | string | @@@         |
  | selectedItem | any    | @@@         |

  **Returns string**

  Inherited from KloValueHelp.getAdditionalDesc

###### getSuggestionItemsFromCache

- getSuggestionItemsFromCache(cacheItem): Promise\<KloEntitySet\<KloEntity\>\>

- **Parameters**

  | Name      | Type | Description |
  |-----------|------|-------------|
  | cacheItem | any  | @@@         |

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Inherited from KloValueHelp.getSuggestionItemsFromCache

###### getSuggestionItemsP

- getSuggestionItemsP(): Promise\<KloEntitySet\<KloEntity\>\>

- **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Promise that resolves to a KloEntitySet containing the suggestion items

  **Description**

  Loads and returns the suggestion items for the value help. This method intelligently manages caching - it returns cached items if already loaded, otherwise it loads the suggestion items based on the configured query and value help type. The method also handles dependent property filtering and fuzzy search filtering.

  **Example**

      // Basic usage
      let suggestionItems = await valueHelp.getSuggestionItemsP();
      suggestionItems.forEach(item => {
          console.log("Key:", item[valueHelp._vhInfo.key]);
          console.log("Display:", item[valueHelp._vhInfo.displaytext]);
      });

      // With filtering
      valueHelp.suggestionItemsFilter = "ABC";
      let filteredItems = await valueHelp.getSuggestionItemsP();

  **See**

  - suggestionItems to get already loaded items without triggering a load
  - suggestionItemsFilter to set filtering criteria

  Inherited from KloValueHelp.getSuggestionItemsP

###### getSuggetionItemsP

- getSuggetionItemsP(): Promise\<KloEntitySet\<KloEntity\>\>

- **Deprecated**

  \<\>

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Inherited from KloValueHelp.getSuggetionItemsP

###### getUniqueKeyForSuggestionItems

- getUniqueKeyForSuggestionItems(): string

- **Returns string**

  Inherited from KloValueHelp.getUniqueKeyForSuggestionItems

###### getVHProviderClass

- getVHProviderClass(): Promise\<KloQueryValueHelp \| KloSavedQueryValueHelp \| KloSystemFieldValueHelp \| KloConfigValueHelp \| KloTransactionValueHelp\>

- **Returns Promise\<KloQueryValueHelp \| KloSavedQueryValueHelp \| KloSystemFieldValueHelp \| KloConfigValueHelp \| KloTransactionValueHelp\>**

  Inherited from KloValueHelp.getVHProviderClass

###### getValueHelpCache

- getValueHelpCache(): Promise\<{  
      Querymap: {};  
      vhItemCache: TimedCache\<string, any\>;  
      vhSuggestionsCache: TimedCache\<string, cacheSuggestionES\>;  
  }\>

- **Returns Promise\<{     Querymap: {};     vhItemCache: TimedCache\<string, any\>;     vhSuggestionsCache: TimedCache\<string, cacheSuggestionES\>; }\>**

  Promise that resolves to an object containing cache structures

  **Description**

  Gets the value help cache objects containing suggestion items and query mappings. This method provides access to the underlying cache structures used by the value help system for performance optimization. Useful for debugging or custom cache management scenarios.

  **Example**

      let cache = await valueHelp.getValueHelpCache();
      console.log("Suggestions cache:", cache.vhSuggestionsCache);
      console.log("Items cache:", cache.vhItemCache);
      console.log("Query mappings:", cache.Querymap);
      @private

  Inherited from KloValueHelp.getValueHelpCache

###### getVhInfoMetada

- getVhInfoMetada(): Promise\<m_value_help_def\>

- **Deprecated**

  \<\>

  **Returns Promise\<m_value_help_def\>**

  Inherited from KloValueHelp.getVhInfoMetada

###### getVhInfoMetadata

- getVhInfoMetadata(): Promise\<m_value_help_def\>

- **Returns Promise\<m_value_help_def\>**

  Promise that resolves to the value help metadata object

  **Description**

  Gets the metadata information for the current value help object. This includes configuration details such as the value help type, key field, display field, query information, and other metadata used to configure the value help behavior.

  **Example**

      let vhInfo = await valueHelp.getVhInfoMetadata();
      console.log("VH Type:", vhInfo.s_object_type);
      console.log("Key field:", vhInfo.key);
      console.log("Display field:", vhInfo.displaytext);
      console.log("Query ID:", vhInfo.r?.queryInfo?.queryid);

  Inherited from KloValueHelp.getVhInfoMetadata

###### initP

- initP(): Promise\<void\>

- **Returns Promise\<void\>**

  **Description**

  awaiting this method will make sure description property getter can be triggered.

  **Example**

      await valueHelp.initP();

  Inherited from KloValueHelp.initP

###### isPermittedValue

- isPermittedValue(keyValue): Promise\<boolean\>

- **Parameters**

  | Name     | Type | Description |
  |----------|------|-------------|
  | keyValue | any  | @@@         |

  **Returns Promise\<boolean\>**

  **Todo**

  implementation pending

  Inherited from KloValueHelp.isPermittedValue

###### loadVhData

- loadVhData(ItemKey): Promise\<any\>

- **Parameters**

  | Name    | Type | Description |
  |---------|------|-------------|
  | ItemKey | any  | @@@         |

  **Returns Promise\<any\>**

  Inherited from KloValueHelp.loadVhData

###### suggestionItemsP

- suggestionItemsP(): Promise\<KloEntitySet\<KloEntity\>\>

- **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Inherited from KloValueHelp.suggestionItemsP

###### updateSuggMap

- updateSuggMap(map, es): any

- **Parameters**

  | Name | Type    | Description |
  |------|---------|-------------|
  | map  | any     | @@@         |
  | es   | any\[\] | @@@         |

  **Returns any**

  Inherited from KloValueHelp.updateSuggMap

###### updateVhItemCache

- updateVhItemCache(entity, s_object_type?): void

- **Parameters**

  | Name          | Type   | Attributes   | Description |
  |---------------|--------|--------------|-------------|
  | entity        | any    |              | @@@         |
  | s_object_type | string | \<Optional\> | @@@         |

  **Returns void**

  Inherited from KloValueHelp.updateVhItemCache

###### updateVhcache

- updateVhcache(entityset, uniqueKey?, isFromExcel?): void

- FW Internal

  **Parameters**

  | Name        | Type                      | Default | Attributes   | Description |
  |-------------|---------------------------|---------|--------------|-------------|
  | entityset   | KloEntitySet\<KloEntity\> |         |              | @@@         |
  | uniqueKey   | string                    |         | \<Optional\> | @@@         |
  | isFromExcel | boolean                   | false   |              | @@@         |

  **Returns void**

  Inherited from KloValueHelp.updateVhcache

###### getValueHelp

- getValueHelp(propertyName, vhInfo, parentProxy, flavor?, version?, txn?): Promise\<KloValueHelp\>

- **Parameters**

  | Name         | Type                               | Attributes   | Description                                                              |
  |--------------|------------------------------------|--------------|--------------------------------------------------------------------------|
  | propertyName | string                             |              | The name of the property for which value help is required                |
  | vhInfo       | any                                |              | Either the value help ID string or a complete value help metadata object |
  | parentProxy  | KloEntity \| KloQuery\<KloEntity\> |              | The entity or query instance that owns the property                      |
  | flavor       | string                             | \<Optional\> | Optional flavor name; if not provided, uses the parent's flavor          |
  | version      | string                             | \<Optional\> | Optional version; if not provided, uses the parent's version             |
  | txn          | KloTransaction                     | \<Optional\> | Optional transaction; if not provided, uses the parent's transaction     |

  **Returns Promise\<KloValueHelp\>**

  Promise that resolves to a fully initialized KloValueHelp instance

  **Description**

  Creates and initializes a value help instance manually for a specified entity property. This static method allows you to create value help objects programmatically when you need to work with value helps outside of the normal entity property binding flow.

  **Example**

      // Create value help for an entity property
      let customerVH = await KloValueHelp.getValueHelp(
          "customer_id",
          "vh_customers",
          orderEntity,
          "sales",
          "1.0",
          transaction
      );

      // Use the value help
      let suggestions = await customerVH.getSuggestionItemsP();

  Inherited from KloValueHelp.getValueHelp

### Class KloValueHelp

**Implements**

##### Constructors

###### constructor

- new KloValueHelp(propertyName, vhInfo, parentProxy, flavor?, version?, txn?, \_bVh?): KloValueHelp

- FW Internal

  **Parameters**

  | Name         | Type                               | Attributes   | Description |
  |--------------|------------------------------------|--------------|-------------|
  | propertyName | string                             |              | @@@         |
  | vhInfo       | any                                |              | @@@         |
  | parentProxy  | KloEntity \| KloQuery\<KloEntity\> |              | @@@         |
  | flavor       | string                             | \<Optional\> | @@@         |
  | version      | string                             | \<Optional\> | @@@         |
  | txn          | KloTransaction                     | \<Optional\> | @@@         |
  | \_bVh        | KloValueHelp                       | \<Optional\> | @@@         |

  **Returns KloValueHelp**

##### Properties

| Name            | Type           | Default | Description |
|-----------------|----------------|---------|-------------|
| flavor          | string         |         | @@@         |
| pending_actions | @@@            | @@@     |             |
| txn             | KloTransaction |         | @@@         |
| version         | string         |         | @@@         |

##### Accessors

###### additional_desc

- get additional_desc(): string

- **Returns string**

  **Description**

  method for getting the additional description of the value help

  **Example**

      console.log(valueHelp.additional_desc); // prints additional description

  Implementation of IKloValueHelp.additional_desc

- set additional_desc(newValue): void

- **Parameters**

  | Name     | Type   | Description                 |
  |----------|--------|-----------------------------|
  | newValue | string | New additional description. |

  **Returns void**

  **Description**

  method for setting the additional description of the value help

  **Example**

      valueHelp.additional_desc = "additional_desc";

  Implementation of IKloValueHelp.additional_desc

###### dependentFilter

- get dependentFilter(): string \| string\[\]

- **Returns string \| string\[\]**

  **Description**

  method for getting the dependent filter set for the value help.

  **Example**

      console.log(valueHelp.dependentFilter);

  Implementation of IKloValueHelp.dependentFilter

- set dependentFilter(newVal): void

- **Parameters**

  | Name   | Type                 | Description                     |
  |--------|----------------------|---------------------------------|
  | newVal | string \| string\[\] | New value for dependent filter. |

  **Returns void**

  **Description**

  method for setting the dependent filter dependent filter is used for filtering out the suggestion items. It should be provided creating the value help.

  **Example**

      valueHelp.dependentFilter = "dependant_filter";
               valueHelp.dependentFilter = ["filter1", "filter2"];

  Implementation of IKloValueHelp.dependentFilter

###### description

- get description(): string

- **Returns string**

  the display text from the selected item of this value help

  **Description**

  method for getting description property

  **Example**

      console.log(valueHelp.description); // prints the description

  Implementation of IKloValueHelp.description

- set description(newValue): void

- **Parameters**

  | Name     | Type   | Description       |
  |----------|--------|-------------------|
  | newValue | string | Description value |

  **Returns void**

  **Description**

  method for setting description property

  **Example**

      valueHelp.description = "some_description";

  Implementation of IKloValueHelp.description

###### descriptionFormat

- get descriptionFormat(): string

- **Returns string**

  **Description**

  method for getting the description formation for additional_desc

  **Example**

      console.log(valueHelp.descriptionFormat); // prints description format

  Implementation of IKloValueHelp.descriptionFormat

- set descriptionFormat(newValue): void

- **Parameters**

  | Name     | Type   | Description              |
  |----------|--------|--------------------------|
  | newValue | string | Description Format value |

  **Returns void**

  **Description**

  method for setting the description formation for additional_desc

  **Example**

      valueHelp.descriptionFormat = "desc_format";

  Implementation of IKloValueHelp.descriptionFormat

###### icon

- get icon(): string

- **Returns string**

  **Description**

  for gettign the value help icon from the selected item

  **Example**

      let icon = valueHelp.icon; // gets value help icon

  Implementation of IKloValueHelp.icon

- set icon(newValue): void

- **Parameters**

  | Name     | Type   | Description      |
  |----------|--------|------------------|
  | newValue | string | Value help icon. |

  **Returns void**

  **Description**

  setting the value help icon

  **Example**

      valueHelp.icon = "icon";

  Implementation of IKloValueHelp.icon

###### isFWVH

- get isFWVH(): boolean

- property returns true if VH type is VH_TRANSACTION, VH_TRANSACTION_LANG, VH_CONFIG, VH_CONFIG_LANG

  **Returns boolean**

  **Example**

      isVH=valueHelp.isFWVH

###### list_desc

- get list_desc(): string

- **Returns string**

  **Description**

  method for getting the list description

  **Example**

      console.log(valueHelp.list_desc);

  Implementation of IKloValueHelp.list_desc

- set list_desc(newValue): void

- **Parameters**

  | Name     | Type   | Description           |
  |----------|--------|-----------------------|
  | newValue | string | New list description. |

  **Returns void**

  **Description**

  method for setting the list description

  **Example**

      valueHelp.list_desc = "list_desc";

  Implementation of IKloValueHelp.list_desc

###### listdescriptionFormat

- get listdescriptionFormat(): string

- **Returns string**

  **Description**

  method for getting the list description format

  **Example**

      console.log(valueHelp.listdescriptionFormat);

  Implementation of IKloValueHelp.listdescriptionFormat

- set listdescriptionFormat(newValue): void

- **Parameters**

  | Name     | Type   | Description                  |
  |----------|--------|------------------------------|
  | newValue | string | New list description format. |

  **Returns void**

  **Description**

  method for setting the list description format

  **Example**

      valueHelp.listdescriptionFormat = "list_desc_format";

  Implementation of IKloValueHelp.listdescriptionFormat

###### selectedItem

- get selectedItem(): any

- **Returns any**

  returns the selected item from the value help for the associated entity object.

  **Description**

  When value help is associated with an entity object. The value present for the field will be key of a value help object. Thus the key / description or any other fields can be used from the object. Thus, this method will return the selected item from the value help for the associated entity object.

  **Example**

      console.log(valueHelp.selectedItem);

  Implementation of IKloValueHelp.selectedItem

###### suggestionItems

- get suggestionItems(): KloEntitySet\<KloEntity\>

- **Returns KloEntitySet\<KloEntity\>**

  **Description**

  method for getting the suggestion items. This will provide the already loaded suggestion items. For loading the suggestion items use getSuggestionItemsP method.

  **Example**

      console.log(valueHelp.suggestionItems);

  Implementation of IKloValueHelp.suggestionItems

###### suggestionItemsFilter

- get suggestionItemsFilter(): string

- **Returns string**

  **Description**

  method for fuzzy filtering the suggestion items. This method gives the existing fuzzy filter set for the value help.

  **Example**

      console.log(valueHelp.suggestionItemsFilter);

  Implementation of IKloValueHelp.suggestionItemsFilter

- set suggestionItemsFilter(newVal): void

- **Parameters**

  | Name   | Type   | Description                           |
  |--------|--------|---------------------------------------|
  | newVal | string | Fuzzy filter for the suggestion items |

  **Returns void**

  **Description**

  method for setting the fuzzy filter for the suggestion items. This method sets the fuzzy filter string for the suggestion items.

  **Example**

      valueHelp.suggestionItemsFilter = "suggestion_items_filter";

  Implementation of IKloValueHelp.suggestionItemsFilter

###### vhType

- get vhType(): string

- **Returns string**

##### Methods

###### ClearVHItemsCache

- ClearVHItemsCache(SuggestionsKey): void

- **Parameters**

  | Name           | Type   | Description |
  |----------------|--------|-------------|
  | SuggestionsKey | string | @@@         |

  **Returns void**

###### ClearVHSuggestionCache

- ClearVHSuggestionCache(SuggestionsKey): void

- **Parameters**

  | Name           | Type   | Description |
  |----------------|--------|-------------|
  | SuggestionsKey | string | @@@         |

  **Returns void**

###### addToPendingLoad

- addToPendingLoad(ItemKey): Promise\<void\>

- **Parameters**

  | Name    | Type   | Description |
  |---------|--------|-------------|
  | ItemKey | string | @@@         |

  **Returns Promise\<void\>**

###### attachDataChangeHandlers

- attachDataChangeHandlers(fn): void

- **Parameters**

  | Name | Type | Description                                                     |
  |------|------|-----------------------------------------------------------------|
  | fn   | any  | function to be called when the value help is loaded or changed. |

  **Returns void**

  **Description**

  attachDataChangeHandlers can be used to attach a function to be called when the value help is loaded or changed.

  **Example**

      valueHelp.attachDataChangeHandlers(()=>{
                   console.log("value help changed");
               });

  Implementation of IKloValueHelp.attachDataChangeHandlers

###### calculateDepProps

- calculateDepProps(vh): Promise\<void\>

- **Parameters**

  | Name | Type         | Description |
  |------|--------------|-------------|
  | vh   | KloValueHelp | @@@         |

  **Returns Promise\<void\>**

###### clone

- clone(es): KloEntitySet\<KloEntity\>

- FW Internal

  **Parameters**

  | Name | Type                      | Description |
  |------|---------------------------|-------------|
  | es   | KloEntitySet\<KloEntity\> | @@@         |

  **Returns KloEntitySet\<KloEntity\>**

###### extractProperties

- extractProperties(node, data): void

- **Parameters**

  | Name | Type             | Description |
  |------|------------------|-------------|
  | node | IWhereConditions | @@@         |
  | data | any              | @@@         |

  **Returns void**

###### fetch

- fetch(): Promise\<any\>

- **Returns Promise\<any\>**

  Promise that resolves to the parent object's entity set

  **Description**

  Gets the parent object's (Entity or Query) associated entity set. This method loads the selected value and ensures that the parent entity set is available. For entity-based value helps, it returns the entity's entity set. For query-based value helps, it returns the query's entity set.

  **Example**

      // For entity-based value help
      let entityData = await entityValueHelp.fetch();

      // For query-based value help
      let queryData = await queryValueHelp.fetch();

  Implementation of IKloValueHelp.fetch

###### fireQuery

- fireQuery(modified?): Promise\<KloEntitySet\<KloEntity\>\>

- **Parameters**

  | Name     | Type | Attributes   | Description |
  |----------|------|--------------|-------------|
  | modified | any  | \<Optional\> | @@@         |

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

###### getAdditionalDesc

- getAdditionalDesc(descFormat, selectedItem): string

- **Parameters**

  | Name         | Type   | Description |
  |--------------|--------|-------------|
  | descFormat   | string | @@@         |
  | selectedItem | any    | @@@         |

  **Returns string**

  Implementation of IKloValueHelp.getAdditionalDesc

###### getSuggestionItemsFromCache

- getSuggestionItemsFromCache(cacheItem): Promise\<KloEntitySet\<KloEntity\>\>

- **Parameters**

  | Name      | Type | Description |
  |-----------|------|-------------|
  | cacheItem | any  | @@@         |

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

###### getSuggestionItemsP

- getSuggestionItemsP(): Promise\<KloEntitySet\<KloEntity\>\>

- **Returns Promise\<KloEntitySet\<KloEntity\>\>**

  Promise that resolves to a KloEntitySet containing the suggestion items

  **Description**

  Loads and returns the suggestion items for the value help. This method intelligently manages caching - it returns cached items if already loaded, otherwise it loads the suggestion items based on the configured query and value help type. The method also handles dependent property filtering and fuzzy search filtering.

  **Example**

      // Basic usage
      let suggestionItems = await valueHelp.getSuggestionItemsP();
      suggestionItems.forEach(item => {
          console.log("Key:", item[valueHelp._vhInfo.key]);
          console.log("Display:", item[valueHelp._vhInfo.displaytext]);
      });

      // With filtering
      valueHelp.suggestionItemsFilter = "ABC";
      let filteredItems = await valueHelp.getSuggestionItemsP();

  **See**

  - suggestionItems to get already loaded items without triggering a load
  - suggestionItemsFilter to set filtering criteria

  Implementation of IKloValueHelp.getSuggestionItemsP

###### getSuggetionItemsP

- getSuggetionItemsP(): Promise\<KloEntitySet\<KloEntity\>\>

- **Deprecated**

  \<\>

  **Returns Promise\<KloEntitySet\<KloEntity\>\>**

###### getUniqueKeyForSuggestionItems

- getUniqueKeyForSuggestionItems(): string

- **Returns string**

  Implementation of IKloValueHelp.getUniqueKeyForSuggestionItems

###### getVHProviderClass

- getVHProviderClass(): Promise\<KloQueryValueHelp \| KloSavedQueryValueHelp \| KloSystemFieldValueHelp \| KloConfigValueHelp \| KloTransactionValueHelp\>

- **Returns Promise\<KloQueryValueHelp \| KloSavedQueryValueHelp \| KloSystemFieldValueHelp \| KloConfigValueHelp \| KloTransactionValueHelp\>**

###### getValueHelpCache

- getValueHelpCache(): Promise\<{  
      Querymap: {};  
      vhItemCache: TimedCache\<string, any\>;  
      vhSuggestionsCache: TimedCache\<string, cacheSuggestionES\>;  
  }\>

- **Returns Promise\<{     Querymap: {};     vhItemCache: TimedCache\<string, any\>;     vhSuggestionsCache: TimedCache\<string, cacheSuggestionES\>; }\>**

  Promise that resolves to an object containing cache structures

  **Description**

  Gets the value help cache objects containing suggestion items and query mappings. This method provides access to the underlying cache structures used by the value help system for performance optimization. Useful for debugging or custom cache management scenarios.

  **Example**

      let cache = await valueHelp.getValueHelpCache();
      console.log("Suggestions cache:", cache.vhSuggestionsCache);
      console.log("Items cache:", cache.vhItemCache);
      console.log("Query mappings:", cache.Querymap);
      @private

  Implementation of IKloValueHelp.getValueHelpCache

###### getVhInfoMetada

- getVhInfoMetada(): Promise\<m_value_help_def\>

- **Deprecated**

  \<\>

  **Returns Promise\<m_value_help_def\>**

###### getVhInfoMetadata

- getVhInfoMetadata(): Promise\<m_value_help_def\>

- **Returns Promise\<m_value_help_def\>**

  Promise that resolves to the value help metadata object

  **Description**

  Gets the metadata information for the current value help object. This includes configuration details such as the value help type, key field, display field, query information, and other metadata used to configure the value help behavior.

  **Example**

      let vhInfo = await valueHelp.getVhInfoMetadata();
      console.log("VH Type:", vhInfo.s_object_type);
      console.log("Key field:", vhInfo.key);
      console.log("Display field:", vhInfo.displaytext);
      console.log("Query ID:", vhInfo.r?.queryInfo?.queryid);

  Implementation of IKloValueHelp.getVhInfoMetadata

###### initP

- initP(): Promise\<void\>

- **Returns Promise\<void\>**

  **Description**

  awaiting this method will make sure description property getter can be triggered.

  **Example**

      await valueHelp.initP();

###### isPermittedValue

- isPermittedValue(keyValue): Promise\<boolean\>

- **Parameters**

  | Name     | Type | Description |
  |----------|------|-------------|
  | keyValue | any  | @@@         |

  **Returns Promise\<boolean\>**

  **Todo**

  implementation pending

  Implementation of IKloValueHelp.isPermittedValue

###### loadVhData

- loadVhData(ItemKey): Promise\<any\>

- **Parameters**

  | Name    | Type | Description |
  |---------|------|-------------|
  | ItemKey | any  | @@@         |

  **Returns Promise\<any\>**

###### suggestionItemsP

- suggestionItemsP(): Promise\<KloEntitySet\<KloEntity\>\>

- **Returns Promise\<KloEntitySet\<KloEntity\>\>**

###### updateSuggMap

- updateSuggMap(map, es): any

- **Parameters**

  | Name | Type    | Description |
  |------|---------|-------------|
  | map  | any     | @@@         |
  | es   | any\[\] | @@@         |

  **Returns any**

###### updateVhItemCache

- updateVhItemCache(entity, s_object_type?): void

- **Parameters**

  | Name          | Type   | Attributes   | Description |
  |---------------|--------|--------------|-------------|
  | entity        | any    |              | @@@         |
  | s_object_type | string | \<Optional\> | @@@         |

  **Returns void**

###### updateVhcache

- updateVhcache(entityset, uniqueKey?, isFromExcel?): void

- FW Internal

  **Parameters**

  | Name        | Type                      | Default | Attributes   | Description |
  |-------------|---------------------------|---------|--------------|-------------|
  | entityset   | KloEntitySet\<KloEntity\> |         |              | @@@         |
  | uniqueKey   | string                    |         | \<Optional\> | @@@         |
  | isFromExcel | boolean                   | false   |              | @@@         |

  **Returns void**

###### getValueHelp

- getValueHelp(propertyName, vhInfo, parentProxy, flavor?, version?, txn?): Promise\<KloValueHelp\>

- **Parameters**

  | Name         | Type                               | Attributes   | Description                                                              |
  |--------------|------------------------------------|--------------|--------------------------------------------------------------------------|
  | propertyName | string                             |              | The name of the property for which value help is required                |
  | vhInfo       | any                                |              | Either the value help ID string or a complete value help metadata object |
  | parentProxy  | KloEntity \| KloQuery\<KloEntity\> |              | The entity or query instance that owns the property                      |
  | flavor       | string                             | \<Optional\> | Optional flavor name; if not provided, uses the parent's flavor          |
  | version      | string                             | \<Optional\> | Optional version; if not provided, uses the parent's version             |
  | txn          | KloTransaction                     | \<Optional\> | Optional transaction; if not provided, uses the parent's transaction     |

  **Returns Promise\<KloValueHelp\>**

  Promise that resolves to a fully initialized KloValueHelp instance

  **Description**

  Creates and initializes a value help instance manually for a specified entity property. This static method allows you to create value help objects programmatically when you need to work with value helps outside of the normal entity property binding flow.

  **Example**

      // Create value help for an entity property
      let customerVH = await KloValueHelp.getValueHelp(
          "customer_id",
          "vh_customers",
          orderEntity,
          "sales",
          "1.0",
          transaction
      );

      // Use the value help
      let suggestions = await customerVH.getSuggestionItemsP();

###### updateDepsForVals

- updateDepsForVals(oVh, ent, epid, val, eKey): Promise\<void\>

- **Parameters**

  | Name | Type                               | Description |
  |------|------------------------------------|-------------|
  | oVh  | KloValueHelp                       | @@@         |
  | ent  | KloEntity \| KloQuery\<KloEntity\> | @@@         |
  | epid | string                             | @@@         |
  | val  | string                             | @@@         |
  | eKey | string                             | @@@         |

  **Returns Promise\<void\>**
