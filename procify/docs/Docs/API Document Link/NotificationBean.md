---
sidebar_position: 23
sidebar_label: "NotificationBean"
title: "PROCIFY API: NotificationBean"
toc_max_heading_level: 3
---

# PROCIFY API: NotificationBean

## Classes

### Class NotificationBean

##### Constructors

###### constructor

- new NotificationBean(txn, template_id, object, userObject): NotificationBean

- FW Internal

  **Parameters**

  | Name        | Type           | Description |
  |-------------|----------------|-------------|
  | txn         | KloTransaction | @@@         |
  | template_id | string         | @@@         |
  | object      | any            | @@@         |
  | userObject  | any            | @@@         |

  **Returns NotificationBean**

##### Properties

| Name         | Type               | Default | Description |
|--------------|--------------------|---------|-------------|
| ccList       | @@@                | @@@     |             |
| channel      | string             |         | @@@         |
| configValue  | any                | @@@     |             |
| enable_app   | Boolean            |         | @@@         |
| enable_email | Boolean            |         | @@@         |
| enable_sms   | Boolean            |         | @@@         |
| ent_obj_type | string             |         | @@@         |
| entityname   | string             |         | @@@         |
| flavor       | string             |         | @@@         |
| m_type       | @@@                |         | @@@         |
| object       | KloEntity          |         | @@@         |
| parsedCcList | IParsedAddressList |         | @@@         |
| parsedToList | IParsedAddressList |         | @@@         |
| ref_id       | string             |         | @@@         |
| template_id  | string             |         | @@@         |
| toList       | @@@                | @@@     |             |
| userObject   | any                |         | @@@         |
| verion       | string             |         | @@@         |

##### Methods

###### getCountryCodeFromConfig

- getCountryCodeFromConfig(): Promise\<any\>

- FW Internal

  **Returns Promise\<any\>**

###### getInternetAddressFromUser

- getInternetAddressFromUser(userIds, type): Promise\<string\[\]\>

- FW Internal

  **Parameters**

  | Name    | Type             | Description |
  |---------|------------------|-------------|
  | userIds | string\[\]       | @@@         |
  | type    | NotificationType | @@@         |

  **Returns Promise\<string\[\]\>**

###### getParsedAddressList

- getParsedAddressList(addressList, isToList?): Promise\<IParsedAddressList\>

- FW Internal

  **Parameters**

  | Name        | Type       | Attributes   | Description |
  |-------------|------------|--------------|-------------|
  | addressList | string\[\] |              | @@@         |
  | isToList    | boolean    | \<Optional\> | @@@         |

  **Returns Promise\<IParsedAddressList\>**

  parsedAddressMap { SMS : \[\], EMAIL : \[\], USERIDS : \[\] , APP : \[\]}

###### getTemplate

- getTemplate(): Promise\<m_notification\>

- FW Internal

  **Returns Promise\<m_notification\>**

###### getUserDetails

- getUserDetails(userId): Promise\<KloEntity\>

- FW Internal

  **Parameters**

  | Name   | Type | Description |
  |--------|------|-------------|
  | userId | any  | @@@         |

  **Returns Promise\<KloEntity\>**

###### insertData

- insertData(type, queryName, notifMap, templateInfo?): Promise\<void\>

- FW Internal

  **Parameters**

  | Name | Type | Description |
  |---|---|---|
  | type | NotificationType | @@@ |
  | queryName | — | @@@ |
  | notifMap | — | @@@ |
  | templateInfo | m_notification (optional) | @@@ |

  **Returns Promise\<void\>**

###### isAppEnabled

- isAppEnabled(): Promise\<boolean\>

- FW Internal

  **Returns Promise\<boolean\>**

  **Description**

  Checks whether APP (push) notifications are enabled on this bean's template. Used by callers that trigger the FCM push directly (e.g. addNotification) to gate it the same way insertData gates the m_app_spool insert on enable_app. //PR0045

  **Raman**

  11Aug2026 7-2-XX PROC-27952 - Added enable_app check helper for addNotification's direct FCM push

###### isEmailAllowed

- isEmailAllowed(email): boolean

- **Parameters**

  | Name  | Type   | Description |
  |-------|--------|-------------|
  | email | string | @@@         |

  **Returns boolean**

###### is_email

- is_email(email): boolean

- **Parameters**

  | Name  | Type   | Description |
  |-------|--------|-------------|
  | email | string | @@@         |

  **Returns boolean**

###### is_mobile_number

- is_mobile_number(number): Promise\<boolean\>

- **Parameters**

  | Name   | Type   | Description |
  |--------|--------|-------------|
  | number | string | @@@         |

  **Returns Promise\<boolean\>**

###### loadNotificationHandler

- loadNotificationHandler(spoolEntity?): Promise\<default\>

- PROC-25922

  **Parameters**

  | Name        | Type | Attributes   | Description                                            |
  |-------------|------|--------------|--------------------------------------------------------|
  | spoolEntity | any  | \<Optional\> | The spool entity for attachment operations (PROC-25922 |

  **Returns Promise\<default\>**

  Instance of the notification handler or null if not found

  **Nayan**

  17MAR2026 - Load the notification handler class Attempts to load a class file from the notification folder with the same name as template_id

  **Nayan**

  18MAR2026)

###### parseNotificationTemplate

- parseNotificationTemplate(template): Promise\<any\>

- FW Internal

  **Parameters**

  | Name     | Type | Description |
  |----------|------|-------------|
  | template | any  | @@@         |

  **Returns Promise\<any\>**

###### pushTemplateToPool

- pushTemplateToPool(templateInfo): Promise\<void\>

- FW Internal

  **Parameters**

  | Name         | Type           | Description |
  |--------------|----------------|-------------|
  | templateInfo | m_notification | @@@         |

  **Returns Promise\<void\>**

###### sendNotification

- sendNotification(): Promise\<void\>

- FW Internal

  **Returns Promise\<void\>**

###### setCC

- setCC(cc): void

- **Parameters**

  | Name | Type       | Description                                                                  |
  |------|------------|------------------------------------------------------------------------------|
  | cc   | string\[\] | Array of CC recipient identifiers (user_id, mobile number, or email address) |

  **Returns void**

  **Description**

  Sets the carbon copy recipient list for the notification. The cc_list contains secondary recipients who will receive a copy of the notification. CC recipients are typically used for email notifications and are only applicable to email type notifications.

  **Example**

      notificationBean.setCC(["manager001", "supervisor@company.com"]);

  **See**

  setTO to set primary recipients

###### setCreatedTime

- setCreatedTime(createdTime): void

- **Parameters**

  | Name        | Type   | Description                                        |
  |-------------|--------|----------------------------------------------------|
  | createdTime | number | The creation timestamp in milliseconds since epoch |

  **Returns void**

  **Description**

  Sets the creation timestamp for the notification. This timestamp can be used to track when the notification was originally created and for sorting or filtering notifications by creation time.

  **Example**

      notificationBean.setCreatedTime(Date.now());
      notificationBean.setCreatedTime(new Date().getTime());

###### setFlavor

- setFlavor(flavor): void

- **Parameters**

  | Name   | Type   | Description                                         |
  |--------|--------|-----------------------------------------------------|
  | flavor | string | The flavor name to associate with this notification |

  **Returns void**

  **Description**

  Sets the flavor (application module) context for the notification. This determines which application flavor the notification is associated with, affecting routing and context when the notification is processed.

  **Example**

      notificationBean.setFlavor("order_management");
      notificationBean.setFlavor("inventory_control");

###### setKeyVal

- setKeyVal(key): void

- **Parameters**

  | Name | Type   | Description                                       |
  |------|--------|---------------------------------------------------|
  | key  | string | The key value to associate with this notification |

  **Returns void**

  **Description**

  Sets a key value for notification context. This key can be used to identify or reference specific data related to the notification, such as an entity key, transaction ID, or other business identifier.

  **Example**

      notificationBean.setKeyVal("ORD123456");
      notificationBean.setKeyVal("CUST001_INV789");

###### setNotifId

- setNotifId(notif_id): void

- **Parameters**

  | Name     | Type   | Description                                                     |
  |----------|--------|-----------------------------------------------------------------|
  | notif_id | string | The notification identifier to associate with this notification |

  **Returns void**

  **Description**

  Sets the notification identifier for tracking and reference. This unique identifier helps track the notification through its lifecycle and can be used for correlation in logs and debugging.

  **Example**

      notificationBean.setNotifId("NOTIF_001_2024");
      notificationBean.setNotifId(generateUniqueId());

###### setScreen

- setScreen(screenId): void

- **Parameters**

  | Name     | Type   | Description                                               |
  |----------|--------|-----------------------------------------------------------|
  | screenId | string | The screen identifier to associate with this notification |

  **Returns void**

  **Description**

  Sets the screen identifier for notification context. This specifies which screen or page the notification relates to, useful for navigation and context when the notification is clicked.

  **Example**

      notificationBean.setScreen("order_details");
      notificationBean.setScreen("dashboard_main");

###### setSource

- setSource(source): void

- **Parameters**

  | Name   | Type   | Description                                               |
  |--------|--------|-----------------------------------------------------------|
  | source | string | The source identifier to associate with this notification |

  **Returns void**

  **Description**

  Sets the source identifier for the notification. This indicates where or what triggered the notification, helping with categorization and tracking of notification origins.

  **Example**

      notificationBean.setSource("order_processing");
      notificationBean.setSource("scheduled_task");
      notificationBean.setSource("user_action");

###### setSubscreen

- setSubscreen(subscreenId): void

- **Parameters**

  | Name        | Type   | Description                                                  |
  |-------------|--------|--------------------------------------------------------------|
  | subscreenId | string | The subscreen identifier to associate with this notification |

  **Returns void**

  **Description**

  Sets the subscreen identifier for notification context. This provides more granular context within a screen, allowing for precise navigation when the notification is clicked.

  **Example**

      notificationBean.setSubscreen("order_items_tab");
      notificationBean.setSubscreen("customer_details_panel");

###### setTO

- setTO(to): void

- **Parameters**

  | Name | Type       | Description                                                               |
  |------|------------|---------------------------------------------------------------------------|
  | to   | string\[\] | Array of recipient identifiers (user_id, mobile number, or email address) |

  **Returns void**

  **Description**

  Sets the recipient list for the notification. The to_list contains the primary recipients who will receive the notification. Recipients can be specified as user IDs, mobile numbers, or email addresses.

  **Example**

      notificationBean.setTO(["user001", "user002", "+1234567890", "user@example.com"]);

  **See**

  setCC to set carbon copy recipients

###### setTagID

- setTagID(tagID): void

- **Parameters**

  | Name  | Type   | Description |
  |-------|--------|-------------|
  | tagID | string | @@@         |

  **Returns void**

  **Description**

  Sets the tag identifier for notification for in app navigation.

###### setURL

- setURL(url): void

- **Parameters**

  | Name | Type   | Description                                             |
  |------|--------|---------------------------------------------------------|
  | url  | string | The URL to redirect to when the notification is clicked |

  **Returns void**

  **Description**

  Sets the redirect URL for push notifications. When users click on the push notification, they will be redirected to this URL. This setting only applies to APP type notifications (push notifications).

  **Example**

      notificationBean.setURL("https://app.company.com/orders/ORD123");
      notificationBean.setURL("/dashboard/notifications");

###### setUserId

- setUserId(userId): void

- **Parameters**

  | Name   | Type   | Description                                             |
  |--------|--------|---------------------------------------------------------|
  | userId | string | The user identifier to associate with this notification |

  **Returns void**

  **Description**

  Sets the user identifier for notification targeting. This specifies which user the notification is specifically intended for, useful for personalization and delivery tracking.

  **Example**

      notificationBean.setUserId("USER001");
      notificationBean.setUserId("john.doe");

###### triggerNotificationEvents

- triggerNotificationEvents(templateInfo, spoolEntity?): Promise\<void\>

- PROC-25922

  **Parameters**

  | Name         | Type           | Attributes   | Description                                            |
  |--------------|----------------|--------------|--------------------------------------------------------|
  | templateInfo | m_notification |              | The notification template information                  |
  | spoolEntity  | any            | \<Optional\> | The spool entity for attachment operations (PROC-25922 |

  **Returns Promise\<void\>**

  **Nayan**

  17MAR2026 - Trigger notification events to generate attachments Loads the notification handler class and executes event methods

  **Nayan**

  18MAR2026)

###### processNotification

- processNotification(notifJson, txn): Promise\<void\>

- FW Internal

  **Parameters**

  | Name      | Type           | Description |
  |-----------|----------------|-------------|
  | notifJson | any            | @@@         |
  | txn       | KloTransaction | @@@         |

  **Returns Promise\<void\>**

###### sendGenericAppNotification

- sendGenericAppNotification(txn, subject, body, to_list): Promise\<void\>

- **Parameters**

  | Name    | Type           | Description |
  |---------|----------------|-------------|
  | txn     | KloTransaction | @@@         |
  | subject | string         | @@@         |
  | body    | string         | @@@         |
  | to_list | string\[\]     | @@@         |

  **Returns Promise\<void\>**

###### sendGenericAppNotificationSilent

- sendGenericAppNotificationSilent(txn, subject, body, to_list): Promise\<void\>

- **Parameters**

  | Name    | Type           | Description |
  |---------|----------------|-------------|
  | txn     | KloTransaction | @@@         |
  | subject | string         | @@@         |
  | body    | string         | @@@         |
  | to_list | string\[\]     | @@@         |

  **Returns Promise\<void\>**
