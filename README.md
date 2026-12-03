# Team Space

A team dashboard. Employees come from an API, and teams are created and saved in the browser.

## Screenshots

### Dashboard

Employee, department, and team counts. Choosing a department opens the filtered list.

![Dashboard](docs/screenshots/dashboard.png)

### Employees

Search by name, 12 cards per page, and filtering from the sidebar.

![Employees](docs/screenshots/employees.png)

### Profile

Role, department, contact details, and the teams the person belongs to.

![Employee profile](docs/screenshots/profile.png)

### Teams

A team can be created, given members, and deleted. The list stays in `localStorage`.

![Teams](docs/screenshots/teams.png)

## Features

- Loads employees from DummyJSON and groups them by the real departments from the API.
- Searches by name and paginates the list.
- Filters employees from the sidebar or from the Dashboard.
- Shows an employee profile, with a photo and their teams.
- Creates and deletes teams, and adds or removes members. Teams remain after a refresh.

## Getting started

```bash
npm install
npm run dev
```

The app runs at [http://localhost:5173](http://localhost:5173).

## Data

- Employees come from `https://dummyjson.com/users?limit=208`.
- Photos come from `https://i.pravatar.cc`, using the employee id.
- Teams are stored in `localStorage`, under the key `teams`.
