To set up the test env:

Run the TripStack_TestDB.sql in dbeaver
Ensure all of the below is included in your .env file

<!-- This is for the development database -->

DBNAME=
DBPASSWORD=
DBUSER=

<!-- This is for the test database set up & tear down -->

DBNAMETEST=
DBPASSWORDTEST=
DBUSERTEST=

DBUSERADMINPASSWORD=
DBUSERADMINUSER=

<!-- Running the test suite -->

Run npm test

This test suite has a --watchAll on it so it will continously run all tests on file changes.
