# Technical Documentation

## Project Overview

This project is a personal portfolio website developed using HTML, CSS, and JavaScript. It builds on Assignments 1, 2, and 3 by adding dark and light modes, repository search, improved error handling, and accessibility improvements. The website includes information about me, my projects, my interests, a contact form, and a section displaying my public GitHub repositories. The final website is deployed using GitHub Pages.

## Project Structure

- `index.html` contains the structure and content of the website, including the GitHub repositories section, its controls, and the theme toggle button.
- `css/styles.css` contains the styling, responsive design, transitions, styling for the repository controls and links, theme colors, and accessibility-related styling.
- `js/script.js` contains the JavaScript for the greeting, Show More / Show Less button, contact form validation, GitHub API integration, searching, filtering, sorting, theme management, retry functionality, and localStorage.
- `assets/images/` contains the images used for the projects.
- `docs/technical-documentation.md` explains the implementation and testing.
- `docs/ai-usage-report.md` documents how AI was used during development.
- `docs/user-guide.md` explains how visitors can use the website.
- `README.md` provides an overview of the project, setup instructions, and the live website link.

## HTML

The website is divided into About Me, Projects, GitHub Repositories, Interests, and Contact sections. Navigation links are used to move between the main sections.

The About Me section includes a button that displays or hides additional information. The Projects section contains two projects with titles, descriptions, and images. The Contact section contains fields for name, email, and message, along with an area for displaying feedback. A short note explains that the form is for demonstration purposes only.

The GitHub Repositories section contains a search field and two dropdown menus. The search field allows visitors to search repositories by name. The first dropdown allows visitors to filter repositories by language, while the second allows them to sort repositories alphabetically. It also includes an area for displaying the repositories, messages related to loading or errors, and a Retry button that appears when loading fails.

The header includes a button that allows visitors to switch between dark and light modes.

A meta description was added to the HTML head to help search engines understand the content of the website.

## CSS and Responsive Design

CSS is used to style the navigation bar, sections, project cards, contact form, buttons, and GitHub repositories section. Flexbox is used for the navigation bar and contact form.

Media queries are used to adjust the layout for different screen sizes. For example, the navigation links are arranged vertically on smaller screens. The repository controls can also appear on separate lines when there is not enough space.

Smooth transitions are used for buttons and project cards. The GitHub repository links use a simple list layout with separators, and long repository names can wrap to avoid horizontal scrolling.

In Assignment 4, shadows were added to the sections to improve their appearance. Additional CSS rules were added for dark mode, including different background, text, border, button, and form colors.

The search field uses a responsive width to fit smaller screens. Disabled repository controls are displayed with reduced opacity to indicate that they are temporarily unavailable.

## JavaScript and Interactive Features

JavaScript displays a greeting based on the current time. It also controls the Show More / Show Less button, allowing visitors to view additional information about my interests and goals.

The contact form uses JavaScript to check whether all fields are filled in and whether the email address has a valid format. If the input is invalid, an error message appears. If the input is valid, a confirmation message is displayed and the form fields are cleared. The form does not send messages to a server.

The feedback colors are controlled using CSS classes instead of inline JavaScript styling. This allows the error and success messages to have suitable colors in both dark and light modes.

### GitHub API Integration

The website uses the GitHub REST API to retrieve my public repositories from:

`https://api.github.com/users/hybridx9/repos`

The `loadRepositories()` function uses `fetch()` to send a request to the API. Since the request is asynchronous, the function uses `async` and `await` to wait for the response. The `response.ok` property is checked to determine whether the HTTP request was successful.

If the request is successful, the response is converted into JSON and stored in the `repositories` array.

The `displayRepositories()` function then creates links for the repositories using their names and GitHub URLs. These links open in a new tab and use `rel="noopener noreferrer"`.

### Error Handling and Retry Functionality

A loading message is displayed while the request is being processed. The search, filter, and sort controls are disabled during loading.

If the request fails or the response is unsuccessful, a `catch` block displays an error message and makes the Retry button visible.

When the visitor clicks Retry, the `loadRepositories()` function is called again without refreshing the entire page.

If the request succeeds, the repository controls are enabled again, the Retry button remains hidden, and the repositories are displayed.

### Searching, Filtering, and Sorting

The `displayRepositories()` function handles searching, filtering, and sorting.

Visitors can choose between All Repositories, JavaScript, and Other Languages. The function uses `filter()` to select the repositories that match the chosen option based on the `language` property returned by GitHub.

In Assignment 4, a search field was added to allow visitors to search repositories by name. The search input is processed using `trim()` and `toLowerCase()`. The repository names are also converted to lowercase before being compared using `includes()`. This makes the search case-insensitive.

The selected repositories are then sorted by name using `sort()` and `localeCompare()`. Visitors can choose either A–Z or Z–A.

After filtering, searching, and sorting, the repository list is cleared and updated with the matching results. If no repositories match the search or selected filter, a message is displayed.

These three operations work together using the repositories already stored in the array, so a new API request is not required whenever a visitor changes the search, filter, or sort option.

### Dark and Light Modes

The website uses `window.matchMedia()` with `prefers-color-scheme` to detect the system theme preference when the page loads.

The `applyTheme()` function uses `classList.toggle()` to add or remove the `dark-mode` class from the body. The CSS rules associated with this class change the appearance of the website.

The function also updates the theme button text to indicate which mode the visitor can switch to.

When the visitor clicks the theme button, JavaScript switches the current theme and saves the selected preference using localStorage.

### State Management

The website uses `localStorage` to remember the selected repository filter, sort order, and theme.

The following keys are used:

| Key | Stored Values |
|---|---|
| `repoFilter` | `all`, `JavaScript`, `other` |
| `repoSort` | `az`, `za` |
| `theme` | `dark`, `light` |

When a visitor changes either dropdown, its selected value is saved in localStorage. When the page loads again, JavaScript retrieves the saved values and applies them to the dropdowns.

The selected theme is also restored when the page loads. If no valid theme preference has been saved, the website uses the system theme preference.

This allows the selected filter, sort, and theme options to remain the same even after the page is refreshed. The search text is not saved.

## Accessibility Improvements

The website includes the following accessibility features, including improvements made in Assignment 4:

- Visible focus outlines were added to links, buttons, input fields, and dropdown menus to improve keyboard navigation.
- Different feedback colors were added for dark and light modes to improve readability.
- The `prefers-reduced-motion` media query disables button and project card transitions for visitors who prefer reduced motion.
- The Show More / Show Less button uses `aria-expanded` and `aria-controls` to indicate its state and the content it controls.
- Form fields and repository controls have associated labels.
- Status messages use `role="status"` to help assistive technologies announce updates.
- Project images include alternative text.

## Performance Improvements

The project images were optimized in Assignment 3 to reduce their file sizes and improve loading performance. The Company Waste image was resized from 2048 × 1365 pixels to approximately 900 × 600 pixels, reducing its file size from about 206 KB to 78 KB.

Both project images use `loading="lazy"` to delay loading until needed. Width and height attributes are also used to help prevent layout shifts while the images load.

In Assignment 3, the Lighthouse mobile Performance score increased from 94 to 99 after image optimization. Largest Contentful Paint (LCP) also improved from 3.2 seconds to 2.3 seconds.

These improvements were retained in Assignment 4. The repository search, filtering, and sorting operations use the existing repositories array instead of making additional API requests.

The website uses plain HTML, CSS, and JavaScript without additional frameworks or libraries.

### Lighthouse Results

I used Chrome Lighthouse to evaluate the website in mobile mode on November 28, 2026.

The initial Assignment 4 audit showed that the website was missing a meta description. After adding it, I ran Lighthouse again and also tested the deployed website.

| Category | Initial Local | Final Local | Deployed |
|---|---:|---:|---:|
| Performance | 97 | 100 | 100 |
| Accessibility | 100 | 100 | 100 |
| Best Practices | 100 | 100 | 100 |
| SEO | 91 | 100 | 100 |

The following performance metrics were recorded:

| Metric | Initial Local | Final Local | Deployed |
|---|---:|---:|---:|
| First Contentful Paint | 0.9 s | 0.9 s | 1.0 s |
| Largest Contentful Paint | 2.6 s | 1.7 s | 1.0 s |
| Total Blocking Time | 0 ms | 0 ms | 0 ms |
| Cumulative Layout Shift | 0.03 | 0 | 0.03 |
| Speed Index | 0.9 s | 0.9 s | 1.2 s |

Adding the meta description addressed the SEO issue. Performance measurements can vary between Lighthouse runs depending on loading and testing conditions.

## Testing

### Functional Testing

I tested the original interactive features, including the greeting, Show More / Show Less button, navigation links, and contact form with empty fields, invalid email addresses, and valid inputs. The contact form was also tested with inputs containing only spaces in Assignment 3.

For the GitHub API integration, I checked that the repositories loaded correctly and that their links opened the corresponding GitHub pages. I tested each filter option and both sorting orders to make sure the displayed repositories changed correctly.

I also tested the new search functionality using repository names, different capitalization, and search terms that did not match any repositories. Searching, filtering, and sorting were tested together.

I refreshed the page after changing the filter, sort, and theme options to verify that localStorage restored the saved preferences.

To test error handling, I blocked the GitHub API request using Chrome DevTools. I verified that the error message and Retry button appeared and that the repository controls were disabled. I then removed the request block and clicked Retry. The repositories loaded again without refreshing the page.

I also tested both themes, the contact form feedback colors, and keyboard focus indicators.

### Responsive Testing

I checked the layout at different screen widths using Chrome DevTools.

| Screen Type | Width | Result |
|---|---:|---|
| Desktop | 1440 px | Passed |
| Laptop | 1024 px | Passed |
| Tablet | 768 px | Passed |
| Mobile | 390 px | Passed |
| Small mobile | 320 px | Passed |

I checked the navigation links, project images, repository controls, contact form, and text readability to make sure the content fit the screen properly. The handling of long repository names on smaller screens was also tested in Assignment 3.

### Browser Compatibility

| Browser | Result |
|---|---|
| Google Chrome | Passed |
| Safari | Passed |

The website was tested in Chrome and Safari to check its layout and interactive functionality.

## Deployment

The website was deployed using GitHub Pages.

The deployment source was configured to use the `main` branch and the root folder of the repository. GitHub Pages hosts the static HTML, CSS, JavaScript, and image files without requiring a separate backend server.

The deployed website is available at:

[Live Portfolio](https://hybridx9.github.io/202469160-DeemahAlrashed-assignment4/)

A mobile Lighthouse audit was also performed on the deployed website, achieving a score of 100 in all four tested categories.

## Limitations and Future Improvements

The contact form validates user input but does not send messages because the website does not have a backend. A backend or contact form service could be added in the future.

The GitHub repositories section depends on an internet connection and the availability and rate limits of the GitHub API. The Retry functionality allows visitors to try loading the repositories again if a request fails.

Although the website was tested in Chrome and Safari, further testing could be performed in Firefox and on additional physical devices.

Further image compression and caching improvements could also be considered in the future.