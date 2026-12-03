---
sidebar_position: 22
sidebar_label: "LocalArchive"
title: "PROCIFY API: LocalArchive"
toc_max_heading_level: 3
---

# PROCIFY API: LocalArchive

## Classes

### Class LocalArchive

This delegate method gets called on LifeCycle Event Occurrence. It fetches the archive details of all the flavors and call archiveLocal method with the provided params, one by one to delete the data from client DB.

##### Constructors

###### constructor

- new LocalArchive(\_flavor, \_version, \_eventname): LocalArchive

- **Parameters**

  | Name        | Type       | Description |
  |-------------|------------|-------------|
  | \_flavor    | string     | @@@         |
  | \_version   | string     | @@@         |
  | \_eventname | TFrequency | @@@         |

  **Returns LocalArchive**

##### Properties

##### Methods

###### delegate

- delegate(eventname): void

- **Parameters**

  | Name      | Type       | Description     |
  |-----------|------------|-----------------|
  | eventname | TFrequency | LifeCycle Event |

  **Returns void**

  **Description**

  This delegate method gets called on LifeCycle Event Occurrence. It fetches the archive details of all the flavors and call archiveLocal method with the provided params, one by one to delete the data from client DB.

  **Static**

  **Example**

      LocalArchive.delegate("onAppStart");
