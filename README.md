# Illinois College Campus Life Super App

[Visit the Campus Life Super App](https://fritz-jacob.github.io/CampusLifeSuperApp/)

## Project Overview

The Illinois College Campus Life Super App is a responsive
website designed to help students access campus information
in one convenient location.

Students can explore campus events, view dining options,
navigate campus, access student resources, and check current
weather conditions.

## Website Pages

- Home: Campus overview, quick access links, upcoming events,
  dining information, and live weather.
- Events: Campus events with interactive search and
  category filtering.
- Dining: Dining locations, sample menus, and meal filtering.
- Campus Map: Embedded Google Maps and a searchable
  campus building directory.
- Resources: Student resources, helpful links, search
  filters, and frequently asked questions.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- Open-Meteo API
- Google Maps Embed
- Git and GitHub

## Features

- Responsive desktop and mobile layouts
- Mobile navigation menu
- Interactive search bars
- Category and meal filtering
- Interactive frequently asked questions
- Embedded campus map
- Current weather information
- API loading and error handling
- Accessible navigation and form labels

## API Integration

The website uses the Open-Meteo API to retrieve current
weather information for Jacksonville, Illinois.

JavaScript uses fetch() to request weather data, processes
the JSON response, and dynamically updates the Home page.

The weather section displays:

- Current temperature
- Feels-like temperature
- Wind speed
- Humidity

API documentation: https://open-meteo.com/

## How to Run the Project

1. Download or clone the GitHub repository.
2. Open the project folder in Visual Studio Code.
3. Open index.html using the Live Server extension.
4. Navigate through the website using the navigation bar.

An internet connection is required for Bootstrap,
Google Maps, and live weather information.

## Project Structure

```text
CampusLifeSuperApp/
├── index.html
├── events.html
├── dining.html
├── map.html
├── resources.html
├── style.css
├── script.js
└── README.md
```

## Future Improvements

- Integrate live campus event information.
- Connect to official dining menu data.
- Add personalized student schedules.
- Expand campus map functionality.

## Disclaimer

This website was created as a student web development
project. Event schedules and dining menus are sample
information and may not reflect official college information.

## Author

Jake Fritz
Illinois College
Computer Science
2026