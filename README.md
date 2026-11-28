# Personal Portfolio – Assignment 4

This is my personal portfolio website developed for Assignment 4. It builds on my previous assignments by adding new features, improving accessibility and reliability, and deploying the website using GitHub Pages.

## Live Website

[View My Portfolio](https://hybridx9.github.io/202469160-DeemahAlrashed-assignment4/)

## Features

The website includes an About Me section, two projects with images, an Interests section, and a Contact section.

The About Me section has a Show More / Show Less button that displays additional information when clicked. The contact form uses JavaScript to validate user input and display feedback messages. The website also includes smooth hover transitions and a greeting based on the current time.

A GitHub Repositories section uses the GitHub API to fetch and display my public repositories. Visitors can search repositories by name, filter them by programming language, and sort them by name. The selected filter and sort order are saved using localStorage, so they remain selected after refreshing the page. An error message and a Retry button are displayed if the repositories cannot be loaded.

The website includes dark and light modes. The initial theme is based on the system preference unless the visitor has already selected a theme. The selected theme is saved using localStorage.

Accessibility was improved by adding visible keyboard focus indicators, improving form feedback colors, and supporting reduced motion preferences.

The project images were also optimized to improve loading performance. The website supports desktop, tablet, and mobile screen sizes.

## Technologies Used

HTML, CSS, and JavaScript were used to develop the website. The project also uses the GitHub REST API and localStorage. Git and GitHub were used for version control, and GitHub Pages was used for deployment.

## Setup

1. Clone the repository using:

   ```bash
   git clone https://github.com/hybridx9/202469160-DeemahAlrashed-assignment4.git
   ```

2. Open the project folder using:

   ```bash
   cd 202469160-DeemahAlrashed-assignment4
   ```

3. Run `python3 -m http.server 8000 --bind 127.0.0.1` in the terminal.
4. Open `http://localhost:8000` in a web browser.
5. An internet connection is required to load the GitHub repositories.

No additional packages are required.

## Testing and Performance

The website was tested in Chrome and Safari and at different screen widths to check functionality, responsiveness, and usability.

The deployed website achieved the following mobile Lighthouse scores:

| Category | Score |
|---|---:|
| Performance | 100 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

## Limitations

- The contact form validates input but does not send messages.
- Repository loading depends on the availability and rate limits of the GitHub API.
- Firefox compatibility was not tested.

## AI Usage

ChatGPT was used for guidance, explanations, code suggestions, reviewing the implementation, improving accessibility, testing, and helping in some documentation. I made decisions about the features, adjusted the code to fit my portfolio, and tested the functionality and performance.

More details about AI use are provided in `docs/ai-usage-report.md`.

## Documentation

- [Technical Documentation](docs/technical-documentation.md)
- [User Guide](docs/user-guide.md)
- [AI Usage Report](docs/ai-usage-report.md)