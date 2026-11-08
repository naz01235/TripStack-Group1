# Welcome to Tripstack!

_your all-in-one web app to inspire & organise travel & holiday!_

---

# Setting up

## Cloning

Clone this repo into your preferred directory using

```
git clone https://github.com/naz01235/TripStack-Group1.git
```

or fork it on GitHub and then clone your new repo's link into your preferred directory.

If you need further instruction on how cloning works for GitHub, the TripStack team recommend learning from the source itself.
[Click here for knowledge](https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository)

After cloning make sure to open your repo your preferred way.

## The database

An integral part to getting this locally hosted application running is having the developer database script running.

This API does not have a database seed to run, but an SQL script [TripStack-DeveloperDB](./backend/database/TripStack-DeveloperDB.sql) has been provided in the backend folder. Copy and paste this into a client such as Dbeaver and execute the script.

## First time start up

To make this as easy as possible, we have provided some scripts in our root folder to help you get started. Run the following:

```
npm install
npm run start:first-time
```

This should download all packages and dependancies for both the frontend and backend.

## API keys

This repo uses Duffel API and requires an API key for some functionality to work. We reccomend getting yourself setup using Duffel's own guide, ["Getting Started With Flights"](https://duffel.com/docs/guides/getting-started-with-flights).

It is important to remember that API keys should be kept secret and never posted publically online, which is why we use a .env file in our backend folder.

## dotenv Enviromental Variables

Host names, databse names, API keys, usernames and log in details should never be posted publically online. We keep these hidden using enviromental variables.

In order to run this project, you will need to create a .env file called '.env'. A copy without credentials has been provided in the docs folder called ["env copy"](./docs//env%20copy). Make sure you replace the variables with the relevant information for your database and API keys.

## Running the app

You should now be able to run the code using

```
npm run start:dev
```

This allow you to will run your frontend and backend server on your local host.

## Using the app

Head to http://localhost:5173/ on your preferred browser to start exploring Tripstack.
