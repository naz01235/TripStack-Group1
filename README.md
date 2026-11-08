# Welcome to Tripstack!

_your all-in-one web app to inspire & organise travel & holiday!_

---

# Introduction

TripStack is a travel planning web application designed to help users during the research stage of planning a trip. Holiday-goers often collect inspiration and useful information from a scattershot of sources, including social media platforms such as Instagram, TikTok and Pinterest, websites, and personal notes. With this in mind,the primary aim of our app is to provide a centralised digital space where users can save, organise and revisit all travel-related content in one place; aiming to simplify travel planning and help users turn their inspiration into a more organised collection of ideas.

# Setting up :briefcase:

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

## API keys :passport_control:

This repo uses Duffel API and requires an API key for some functionality to work. We reccomend getting yourself setup using Duffel's own guide, ["Getting Started With Flights"](https://duffel.com/docs/guides/getting-started-with-flights).

It is important to remember that API keys should be kept secret and never posted publically online, which is why we use a .env file in our backend folder.

## dotenv Enviromental Variables

Host names, databse names, API keys, usernames and log in details should never be posted publically online. We keep these hidden using enviromental variables.

In order to run this project, you will need to create a .env file called '.env'. A copy without credentials has been provided in the docs folder called ["env copy"](./docs//env%20copy). Make sure you replace the variables with the relevant information for your database and API keys.

---

# Running the app :flight_departure:

You should now be able to run the code using

```
npm run start:dev
```

This allow you to will run your frontend and backend server on your local host.

## Using the app :flight_arrival:

Head to http://localhost:5173/ on your preferred browser to start exploring TripStack. Please keep in mind that this project was built with chromium in mind, browsers not using this may encounter more issues than others.

---

# Contributions

## The TripStack Team

This project wouldn't have been possible without everyone on the team!

@TathianaReis / Tathiana - thank your for contributing your idea to the team and making us our lovely wireframes. Tathiana worked on all of the website CSS styling and the individual board pages on both the frontend and backend. She gave feedback for the database schema and provided updated SQL code and data. She used her business analytics skills to help the group write documentation and reports.

@ChickenDodger / Stephanie - thank you for grabbing things both big and small, from drafting our first database, implementing external APIs to cleaning up people's code. Stephanie did the backend & frontend code and external API implmentation for our flights pages and functionality. She did the initial set up for the repo and then added React Route later on. Stephanie also researched, reccomended and implemented code for several dependencies on the project which helped make the website look that extra bit more professional.

@naz01235 / Nazifa - thank you for reviewing code and providing feedback on people's work and ideas whilst implementing your own code TripStack. Nazifa worked on the Dashboard page and wrote code for the map functionality for TripStack to be integrated with OpenSteetMap. She added the neccessary code and more to the API, database and frontend.

@Patrizia-Potere / Patrizia - thank you for your early bulk contribution to the frontend and API for the trips page and continuing to pick stuff up after your part was done. Patrizia provided the application architecture figures as well as the code for the trips page, trips filter (coming soon), and API implementation of the trips pages & filtering.

@filipajoao / Filipa - thank you for sharing your ideas and setting up all the user code for us. Filipa wrote the code for the frontend and backend user log in and sign up pages, including encryption for user passwords, and refactoring the database to support users. She also created the footer and contributed to the buttons & navigation bar.

@artiechokeheart / Artemis - thank you for writing such a wonderful readme document. Artemis contributed to code reviews and refactors. She wrote the functionality for the search bar, implementing it in both the backend and across the frontend. She wrote unit tests, some integration tests that were lost (hopefully to be found soon), added test database functionality and start up scripts, and wrote the SQL to add data to the database and generated database data for the team to use.

Everyone on the team contributed to writing the reports, organising, attending meetings and working together to create TripStack.

| Team Member | Core Contributions |
| :--- | :--- |
| **Tathiana** | Wireframes, CSS styling, and board pages (frontend/backend). |
| **Stephanie** | Repo setup, database schema, React Router, and flights API. |
| **Naz** | Dashboard page, OpenStreetMap integration, and map API. |
| **Patrizia** | Architecture figures, trips pages, filtering, and trip API. |
| **Filipa** | Login/signup pages, password encryption, and navbar/footer. |
| **Artemis** | Search bar functionality, test database/scripts, and README. |

## Our Teachers

Thank you to Kenny, Erin, Gemma and Federico for teaching us and giving us your developer knowledge so we could make this project.

## Contributing

Fancy contributing yourself? Learn how using Github's [Contributing to a project](https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-a-project) guide.
