## Schema

1. users
- user_id (PK)
- name
- email
2. trips
- trip_id (PK)
- destination_name
- start_date
- end_date
- description_text
- created_at
3. trip_collaborators
- trip_id (PK, FK)
- user_id (PK, FK)
- role
4. board_items
- item_id (PK)
- trip_id (FK)
- user_id (FK)
- category
- title
- description
- source_url
- media_url
- created_at
5. flight_details
- flight_id (PK)
- item_id (FK)
- departure_airport
- arrival_airport
- departure_date
- arrival_date
- notes
~~
## Diagram
```
+-----------+        +----------------------+        +-----------+
|   users   |        | trip_collaborators   |        |   trips   |
|-----------|        |----------------------|        |-----------|
| PK user_id|<----+  | PK,FK trip_id        |  +--->| PK trip_id|
| name      |     +->| PK,FK user_id        |<-+    | destination|
| email     |        | role                 |       | start_date |
+-----------+        +----------------------+       | end_date   |
                                                     | description|
                                                     +-----------+
                                                           |
                                                           |
                                                           v
                                                   +---------------+
                                                   |  board_items  |
                                                   |---------------|
                                                   | PK item_id    |
                                                   | FK trip_id    |
                                                   | FK user_id    |
                                                   | category      |
                                                   | title         |
                                                   | description   |
                                                   | source_url    |
                                                   | media_url     |
                                                   +---------------+
                                                          |
                                                          |
                                                          v
                                                   +----------------+
                                                   | flight_details |
                                                   |----------------|
                                                   | PK flight_id   |
                                                   | FK item_id     |
                                                   | departure_airpt|
                                                   | arrival_airpt  |
                                                   | departure_date |
                                                   | arrival_date   |
                                                   | notes          |
                                                   +----------------+
```
